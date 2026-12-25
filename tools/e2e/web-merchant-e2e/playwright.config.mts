import { fileURLToPath } from "node:url";
import { createE2EConfig } from "../shared-config.mts";

export default createE2EConfig(fileURLToPath(new URL(".", import.meta.url)), "web-merchant");
