import { MemWalManual } from "@mysten-incubation/memwal/manual";
import { SuiGrpcClient } from "@mysten/sui/grpc";

const MEMWAL_PRIVATE_KEY = process.env.MEMWAL_PRIVATE_KEY;
const MEMWAL_ACCOUNT_ID = process.env.MEMWAL_ACCOUNT_ID;
const SUI_PRIVATE_KEY = process.env.SUI_PRIVATE_KEY;

if (!MEMWAL_PRIVATE_KEY) throw new Error("Missing MEMWAL_PRIVATE_KEY env var");
if (!MEMWAL_ACCOUNT_ID) throw new Error("Missing MEMWAL_ACCOUNT_ID env var");
if (!SUI_PRIVATE_KEY) throw new Error("Missing SUI_PRIVATE_KEY env var (bech32 suiprivkey1...)");

const PACKAGE_ID = "0xcee7a6fd8de52ce645c38332bde23d4a30fd9426bc4681409733dd50958a24c6";

const suiClient = new SuiGrpcClient({
  network: "mainnet",
  baseUrl: "https://fullnode.mainnet.sui.io:443",
});

const memwal = MemWalManual.create({
  key: MEMWAL_PRIVATE_KEY,
  suiPrivateKey: SUI_PRIVATE_KEY,
  suiClient,
  embeddingApiKey: "ollama",
  embeddingApiBase: "http://127.0.0.1:11434/v1",
  embeddingModel: "nomic-embed-text",
  packageId: PACKAGE_ID,
  accountId: MEMWAL_ACCOUNT_ID,
  serverUrl: process.env.MEMWAL_SERVER_URL || "https://relayer.memwal.ai",
  suiNetwork: "mainnet",
});

console.log("--- MemWalManual: Remember (sovereign path) ---");
try {
  const result = await memwal.rememberManual(
    "Testing DEADROP sovereign path via local Ollama embedding.",
    "sovereign"
  );
  console.log("Remember result:", JSON.stringify(result, null, 2));
} catch (err) {
  console.error("Remember failed:", err.message);
  process.exit(1);
}

console.log("\n--- MemWalManual: Recall (sovereign path) ---");
try {
  const result = await memwal.recallManual("DEADROP sovereign", {
    limit: 3,
    namespace: "sovereign",
  });
  console.log("Recall result:", JSON.stringify(result, null, 2));
} catch (err) {
  console.error("Recall failed:", err.message);
  process.exit(1);
}

memwal.destroy();
console.log("\nDone.");
