"use server";

import { DaprApi } from "../dapr/dapr-api";

export async function triggerDapr() {

  console.log("trigger DaprApi.sendMessageToQueue in server action");
  await DaprApi.invokeBinding();

  return {
  };
}
