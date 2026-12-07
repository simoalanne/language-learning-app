import { useAuth } from "@clerk/react";
import { createClient } from "@better-rest/core";
import { createTanstackQueryUtils } from "@better-rest/tanstack-query";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createContext, useContext, useMemo } from "react";
import { getApi } from "../contract.ts" with { type: "macro" };

const queryClient = new QueryClient();

const createApiClient = (getToken: () => Promise<string | null>) =>
	createClient(getApi(), {
		mountPath: "/api",
		headers: {
			authorization: async () => {
				const token = await getToken();
				return token ? `Bearer ${token}` : undefined;
			},
		},
	});

export type ApiClient = ReturnType<typeof createApiClient>;

const createApi = (getToken: () => Promise<string | null>) =>
	createTanstackQueryUtils(createApiClient(getToken));

type ApiClientContextValue = {
	api: ReturnType<typeof createApi>;
};

const ApiClientContext = createContext<ApiClientContextValue | null>(null);

export const ApiClientProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const { getToken } = useAuth();
	const value = useMemo(() => ({ api: createApi(getToken) }), [getToken]);

	return (
		<QueryClientProvider client={queryClient}>
			<ApiClientContext.Provider value={value}>
				{children}
			</ApiClientContext.Provider>
		</QueryClientProvider>
	);
};

export const useApiClient = () => {
	const context = useContext(ApiClientContext);

	if (!context) {
		throw new Error("useApiClient must be used within an ApiClientProvider");
	}

	return context;
};
