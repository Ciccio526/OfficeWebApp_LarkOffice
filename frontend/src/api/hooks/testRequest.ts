import { request } from "../utils/request"
import { useQuery } from "@tanstack/react-query"

export interface TestRequest {
  number: number;
}

export interface TestResponse {
  number: number;
}

const TestResponseQuery = (body: TestRequest) => {
  return request<TestRequest, TestResponse>(
    "/api/test/test_endpoint",
    {
      method: "POST",
      body
    }
  );
}

export const useTestResponseQuery = (body: TestRequest) => {
  return useQuery<TestResponse>({
    queryKey: ["createUser", body],
    queryFn: () => TestResponseQuery(body),
    enabled: false,
  })
}



