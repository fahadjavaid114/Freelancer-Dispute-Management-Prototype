// A browser-session-only demonstration. No network, storage or payment services.
export const statuses = ["Pending", "Under Review", "Resolved"];

export function createDemoService() {
  let nextId = 2;
  const disputes = [{
    id: "1", project: "Sample website redesign", client: "Demo Client",
    freelancer: "Demo Freelancer", amount: 120,
    description: "Fictional disagreement about the requested revision.",
    status: "Under Review",
    messages: [{ sender: "Client", text: "Could we clarify the revision scope?" }]
  }];

  const response = data => ({ data: structuredClone(data) });
  const find = id => {
    const item = disputes.find(d => d.id === String(id));
    if (!item) throw new Error("Dispute not found.");
    return item;
  };
  const required = (value, label, limit = 200) => {
    const text = String(value ?? "").trim();
    if (!text || text.length > limit) throw new Error(label + " is required (maximum " + limit + " characters).");
    return text;
  };
  return {
    async getDisputes() { return response(disputes); },
    async getDisputeById(id) { return response(find(id)); },
    async createDispute(data) {
      const amount = Number(data.amount);
      if (data.amount === "" || !Number.isFinite(amount) || amount <= 0) throw new Error("Enter a positive demo amount.");
      const item = { id: String(nextId++),
        project: required(data.project, "Project"),
        client: required(data.client, "Client"),
        freelancer: required(data.freelancer, "Freelancer"),
        amount, description: required(data.description, "Issue", 2000),
        status: "Pending", messages: [] };
      disputes.push(item);
      return response(item);
    },
    async replyDispute(id, data) {
      const item = find(id);
      if (!["Client", "Freelancer"].includes(data.sender)) throw new Error("Invalid demo sender.");
      item.messages.push({ sender: data.sender, text: required(data.text, "Reply", 1000) });
      return response(item);
    },
    async updateDispute(id, data) {
      if (!statuses.includes(data.status)) throw new Error("Invalid status.");
      const item = find(id);
      item.status = data.status;
      return response(item);
    }
  };
}

export const { createDispute, getDisputes, getDisputeById, replyDispute, updateDispute } = createDemoService();
