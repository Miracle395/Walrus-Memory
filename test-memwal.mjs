import { MemWal } from "@mysten-incubation/memwal";

// Convert hex private key string -> Uint8Array
function hexToBytes(hex) {
  const clean = hex.startsWith("0x") ? hex.slice(2) : hex;
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    bytes[i / 2] = parseInt(clean.substr(i, 2), 16);
  }
  return bytes;
}

const memwal = MemWal.create({
  key: hexToBytes(process.env.MEMWAL_PRIVATE_KEY),
  accountId: process.env.MEMWAL_ACCOUNT_ID,
  serverUrl: process.env.MEMWAL_SERVER_URL,
  namespace: "test",
});

const job = await memwal.remember("Testing DEADROP memwal connection.");
await memwal.waitForRememberJob(job.job_id);
const result = await memwal.recall({ query: "DEADROP" });
console.log(result);
