import assert from "node:assert/strict";
import test from "node:test";
import AIConversation from "../models/AIConversation.js";

test("AI conversations validate structured source citations", async () => {
  const conversation = new AIConversation({
    user: "507f1f77bcf86cd799439011",
    messages: [{
      role: "assistant",
      content: "TCP delivers data reliably.",
      sources: [{
        sourceNumber: 1,
        id: "6b0a78c8e2c3100498671908",
        type: "note",
        title: "TCP",
        content: "TCP delivers data reliably.",
        excerpt: "Reliable transport",
        score: 0.114,
        updatedAt: new Date(),
      }],
    }],
  });

  await assert.doesNotReject(() => conversation.validate());
  assert.equal(conversation.messages[0].sources[0].type, "note");
  assert.equal(conversation.messages[0].sources[0].title, "TCP");
});
