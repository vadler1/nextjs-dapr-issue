import { CommunicationProtocolEnum, DaprClient } from "@dapr/dapr";

const BINDINGS = {
  SIMPLE_HTTP: "simple-http",
} as const;

const DAPR_HOST = process.env.DAPR_HOST || "http://localhost";
const DAPR_HTTP_PORT = process.env.DAPR_HTTP_PORT || "3500";

const daprClient = new DaprClient({
  daprHost: DAPR_HOST,
  daprPort: DAPR_HTTP_PORT,
  communicationProtocol: CommunicationProtocolEnum.HTTP,
  maxBodySizeMb: 512,
});

export class DaprApi {
  static async invokeBinding(): Promise<void> {
    console.log("DaprApi.invokeBinding: before");
    const response = await daprClient.binding.send(BINDINGS.SIMPLE_HTTP, "get", {});
    console.log("DaprApi.invokeBinding: after");
  }
}
