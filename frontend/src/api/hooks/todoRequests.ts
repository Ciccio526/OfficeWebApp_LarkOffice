// api/hooks/todoRequests.ts
import { request } from "../utils/request";
import { useQuery } from "@tanstack/react-query";

export interface TodoNote {
  title: string;
  body_text: string;
  id: number;
}

/* ============================= */
/* CREATE / UPDATE */
/* ============================= */
export interface CreateTodoRequest {
  title: string;
  body_text: string;
  id?: number; // optional → if provided, update
}

export interface CreateTodoResponse {
  id: number;
}

const CreateTodoQuery = (body: CreateTodoRequest) => {
  return request<CreateTodoRequest, CreateTodoResponse>(
    "/api/todo/td_save",
    {
      method: "POST",
      body,
    }
  );
};

export const useCreateTodoQuery = (body: CreateTodoRequest) => {
  return useQuery<CreateTodoResponse>({
    queryKey: ["createTodo", body],
    queryFn: () => CreateTodoQuery(body),
    enabled: false, // manually call refetch()
  });
};

/* ============================= */
/* GET SINGLE TODO */
/* ============================= */
export interface GetTodoRequest {
  id: number;
}

export interface GetTodoResponse {
  title: string;
  body_text: string;
  id: number;
}

const GetTodoQuery = (body: GetTodoRequest) => {
  return request<GetTodoRequest, GetTodoResponse>(
    "/api/todo/td_load",
    {
      method: "POST",
      body,
    }
  );
};

export const useGetTodoQuery = (id: number | null) => {
  return useQuery<GetTodoResponse>({
    queryKey: ["getTodo", id],
    queryFn: () => GetTodoQuery({ id: id as number }),
    enabled: id != null,
  });
};

/* ============================= */
/* LIST ALL TODOS */
/* ============================= */
export interface ListTodoResponse {
  todoList: TodoNote[];
}

const ListTodoQuery = (body: null) => {
  return request<null, ListTodoResponse>(
    "/api/todo/td_loadall",
    {
      method: "POST",
      body,
    }
  );
};

export const useListTodoQuery = (body: null) => {
  return useQuery<ListTodoResponse>({
    queryKey: ["listTodo", body],
    queryFn: () => ListTodoQuery(body),
    enabled: false,
  });
};

/* ============================= */
/* DELETE TODO */
/* ============================= */
export interface DeleteTodoRequest {
  id: number;
}

const DeleteTodoQuery = (body: DeleteTodoRequest) => {
  return request<DeleteTodoRequest, null>(
    "/api/todo/td_delete",
    {
      method: "POST",
      body,
    }
  );
};

export const useDeleteTodoQuery = (body: DeleteTodoRequest) => {
  return useQuery<null>({
    queryKey: ["deleteTodo", body],
    queryFn: () => DeleteTodoQuery(body),
    enabled: false, // manually call refetch()
  });
};