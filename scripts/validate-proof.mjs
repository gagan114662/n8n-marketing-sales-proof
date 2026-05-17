import fs from "node:fs";

const workflow = JSON.parse(fs.readFileSync(new URL("../marketing-sales-automation-control.workflow.json", import.meta.url), "utf8"));

const nodeNames = new Set((workflow.nodes || []).map((node) => node.name));
const requiredNodes = [
  "Webhook - Client Automation Brief",
  "Normalize 5-Phase Brief",
  "Assess Stack Gaps",
  "IF Strategy Ready",
  "Build Supervised Strategy Plan",
  "Block Missing Stack Map",
  "Build Client Review Summary",
  "Respond With Automation Plan"
];

const missingNodes = requiredNodes.filter((name) => !nodeNames.has(name));
const serialized = JSON.stringify(workflow).toLowerCase();
const requiredSignals = ["assessment", "strategy", "implementation", "integration", "measurement", "crm", "ads", "analytics", "guardrail"];
const missingSignals = requiredSignals.filter((signal) => !serialized.includes(signal));

const result = {
  status: missingNodes.length || missingSignals.length ? "FAIL" : "PASS",
  workflowName: workflow.name,
  nodeCount: workflow.nodes?.length || 0,
  missingNodes,
  missingSignals
};

console.log(JSON.stringify(result, null, 2));
if (result.status !== "PASS") process.exit(1);

