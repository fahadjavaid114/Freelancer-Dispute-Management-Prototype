import test from "node:test";
import assert from "node:assert/strict";
import { createDemoService } from "../src/services/api.js";

const input = { project: "Demo logo", client: "Client A", freelancer: "Creator B", amount: "25", description: "Fictional revision" };

test("creates an independent pending case and preserves the fictional seed", async () => {
  const api = createDemoService();
  const { data } = await api.createDispute(input);
  assert.equal(data.amount, 25);
  assert.equal(data.status, "Pending");
  assert.equal((await api.getDisputes()).data.length, 2);
  assert.deepEqual((await api.getDisputeById(data.id)).data, data);
  assert.equal((await createDemoService().getDisputes()).data.length, 1);
});
test("rejects missing fields and nonpositive or invalid amounts", async () => {
  const api = createDemoService();
  for (const amount of ["", "0", "-1", "Infinity", "abc"]) {
    await assert.rejects(api.createDispute({ ...input, amount }), /positive/);
  }
  await assert.rejects(api.createDispute({ ...input, project: " " }), /Project/);
  assert.equal((await api.getDisputes()).data.length, 1);
});
test("supports fictional conversation and status transitions", async () => {
  const api = createDemoService();
  const { data: item } = await api.createDispute(input);
  const { data } = await api.replyDispute(item.id, { sender: "Client", text: "Clarify revision" });
  assert.deepEqual(data.messages, [{ sender: "Client", text: "Clarify revision" }]);
  await assert.rejects(api.replyDispute(item.id, { sender: "Client", text: " " }), /Reply/);
  await assert.rejects(api.replyDispute(item.id, { sender: "Admin", text: "No" }), /sender/);
  assert.equal((await api.updateDispute(item.id, { status: "Resolved" })).data.status, "Resolved");
  await assert.rejects(api.updateDispute(item.id, { status: "Paid" }), /Invalid status/);
});
test("rejects missing cases and returns copies rather than mutable store objects", async () => {
  const api = createDemoService();
  const { data } = await api.getDisputes();
  data[0].messages.length = 0;
  assert.equal((await api.getDisputeById("1")).data.messages.length, 1);
  await assert.rejects(api.getDisputeById("missing"), /not found/);
});
