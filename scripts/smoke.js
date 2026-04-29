const fs = require('fs');
const os = require('os');
const path = require('path');
const out = path.join(os.tmpdir(), 'near-action-output-' + Date.now());
process.env.GITHUB_OUTPUT = out;
process.env.INPUT_MODE = 'gas-report';
process.env.INPUT_DRY_RUN = 'true';
process.env.INPUT_TARGETS = '[{"account_id":"demo.testnet","wasm":"build/demo.wasm"}]';
process.env.INPUT_COMMAND = 'echo smoke';
process.env.INPUT_JOB_ID = 'demo-job';
process.env.INPUT_DELIVERABLE_URL = 'https://github.com/bigguybobby/demo';
require('../dist/index.js');
setTimeout(() => {
  const text = fs.readFileSync(out, 'utf8');
  if (!text.includes('result=') || !text.includes('summary=')) throw new Error('missing action outputs');
  console.log('smoke ok');
}, 25);
