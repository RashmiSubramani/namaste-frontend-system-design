import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";

// ✅ Fix for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Loads customers.proto correctly
const PROTO_PATH = path.join(__dirname, "customers.proto");

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  arrays: true,
});

const customerProto = grpc.loadPackageDefinition(packageDefinition);

const customers = [
  { id: 1, name: "John Doe", age: 20, address: "123 Main St, Bangalore" },
  { id: 2, name: "Jane Smith", age: 25, address: "456 Oak Ave, Chennai" },
  { id: 3, name: "Bob Johnson", age: 30, address: "789 Pine Rd, Coimbatore" },
];

const server = new grpc.Server(); // new GRPC Server

server.addService(customerProto.CustomerService.service, {
  getAll: (call, callback) => {
    callback(null, { customers });
  },

  get: (call, callback) => {
    let customer = customers.find((c) => c.id === call.request.id);
    if (customer) {
      callback(null, customer);
    } else {
      callback({
        code: grpc.status.NOT_FOUND,
        details: "Not Found",
      });
    }
  },

  insert: (call, callback) => {
    let newCustomer = call.request;
    newCustomer.id = Math.random();
    customers.push(newCustomer);
    callback(null, {});
  },

  update: (call, callback) => {
    let updatedCustomer = call.request;
    let index = customers.findIndex((c) => c.id === updatedCustomer.id);
    if (index !== -1) {
      customers[index] = { ...customers[index], ...updatedCustomer };
      callback(null, updatedCustomer);
    } else {
      callback({
        code: grpc.status.NOT_FOUND,
        details: "Not Found",
      });
    }
  },

  remove: (call, callback) => {
    let customerId = call.request.id;
    let index = customers.findIndex((c) => c.id === customerId);
    if (index !== -1) {
      customers.splice(index, 1);
      callback(null, {});
    } else {
      callback({
        code: grpc.status.NOT_FOUND,
        details: "Not Found",
      });
    }
  },
});

server.bindAsync(
  "127.0.0.1:30043",
  grpc.ServerCredentials.createInsecure(),
  (err, port) => {
    if (err) {
      console.error(`Error starting grpc server ${err}`);
      return;
    } else {
      server.start();
      console.log(`Server running at port ${port}`);
    }
  }
);
