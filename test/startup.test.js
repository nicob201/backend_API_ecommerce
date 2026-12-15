import { spawnSync } from "node:child_process";
import { expect } from "chai";

describe("Startup with an unreachable MongoDB", function () {
  this.timeout(20000);

  it("exits with code 1 and a message that names the MongoDB failure", function () {
    // Runs the real entrypoint in a child process: the failure under test is the
    // process dying, so it cannot be observed from inside this process.
    const result = spawnSync(process.execPath, ["src/app.js"], {
      cwd: new URL("..", import.meta.url),
      env: {
        PATH: process.env.PATH,
        NODE_ENV: "production",
        PORT: "0",
        // Nothing listens on port 1; the short timeout keeps the test fast.
        MONGO_URL: "mongodb://127.0.0.1:1/ecommerce?serverSelectionTimeoutMS=500",
      },
      encoding: "utf8",
      timeout: 15000,
    });

    expect(result.status).to.equal(1);
    expect(result.stderr).to.include("MongoDB connection failed");
  });
});
