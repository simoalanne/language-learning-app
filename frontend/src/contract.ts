import { extractContract } from "@better-rest/core";
import { router } from "backend/router";

export const getApi = () => extractContract(router);
