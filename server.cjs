const { register } = require("tsx/esm/api");
register();
import("./server/index.ts").catch((err) => {
  console.error(err);
  process.exit(1);
});
