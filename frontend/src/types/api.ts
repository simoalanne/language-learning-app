import type {
	InferClientError,
	InferClientRequest,
	InferClientResponse,
} from "@better-rest/core";
import type { ApiClient } from "../providers/api-client.tsx";

type Requests = InferClientRequest<ApiClient>;
type Responses = InferClientResponse<ApiClient>;
type Errors = InferClientError<ApiClient>;

export type WordGroup =
	Responses["wordGroups"]["public"]["list"]["body"]["wordGroups"][number];
export type WordGroupTranslation = WordGroup["translations"][number];
export type LanguageName = WordGroupTranslation["languageName"];
export type WordGroupInput = Requests["wordGroups"]["users"]["create"]["body"];
export type GenerateWordsInput = Requests["ai"]["generateWords"]["body"];
export type AiUsageStatus = Responses["ai"]["getUsage"]["body"];
export type AiGenerationHistoryResponse =
	Responses["ai"]["listGenerations"]["body"];
export type AiGenerationHistoryItem =
	AiGenerationHistoryResponse["generations"][number];
export type GenerateWordsResponse = AiGenerationHistoryItem["response"];
export type GeneratedWord = GenerateWordsResponse[number];
export type GeneratedWordTranslation = GeneratedWord["translations"][number];
export type GenerateWordsError = Errors["ai"]["generateWords"];
