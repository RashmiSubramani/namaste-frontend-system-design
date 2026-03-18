import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

// const PROTO_PATH = "../customer.proto";

import path from "path";
import { fileURLToPath } from "url";

// ✅ Fix for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Loads customers.proto correctly
const PROTO_PATH = path.join(__dirname, "../server/customers.proto");

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  arrays: true,
});

const CustomerService =
  grpc.loadPackageDefinition(packageDefinition).CustomerService;

const client = new CustomerService(
  "127.0.0.1:30043",
  grpc.credentials.createInsecure()
);

export default client;
