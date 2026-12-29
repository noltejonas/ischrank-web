// One local, short-lived inference session. Only the 320px buffer crosses
// the worker boundary. No photo, metadata or identifier goes on the network.
import * as ort from "./runtime.js";
ort.env.wasm.numThreads = 1;
ort.env.wasm.proxy = false;
ort.env.wasm.wasmPaths = {
  mjs: new URL("./engine.js", self.location.href).href,
  wasm: new URL("./model.wasm", self.location.href).href,
};
const load = async () => {
  const r = await fetch("./u2netp.onnx");
  if (!r.ok) throw Error("model");
  return ort.InferenceSession.create(await r.arrayBuffer(), {
    executionProviders: ["wasm"],
    graphOptimizationLevel: "all",
  });
};
let session;
self.onmessage = async ({ data: { id, rgba } }) => {
  try {
    const net = await (session ??= load()),
      n = 320 * 320;
    const tensor = new Float32Array(3 * n);
    let white = 1;
    for (let i = 0; i < rgba.length; i += 4)
      white = Math.max(white, rgba[i], rgba[i + 1], rgba[i + 2]);
    for (let i = 0; i < n; i++) {
      tensor[i] = (rgba[4 * i] / white - 0.485) / 0.229;
      tensor[n + i] = (rgba[4 * i + 1] / white - 0.456) / 0.224;
      tensor[2 * n + i] = (rgba[4 * i + 2] / white - 0.406) / 0.225;
    }
    const outputs = await net.run(
      {
        [net.inputNames[0]]: new ort.Tensor(
          "float32",
          tensor,
          [1, 3, 320, 320],
        ),
      },
      [net.outputNames[0]],
    );
    const mask = outputs[net.outputNames[0]].data;
    self.postMessage({ id, mask }, [mask.buffer]);
  } catch {
    self.postMessage({ id, error: true });
  }
};
