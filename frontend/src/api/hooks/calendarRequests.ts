import { request } from "../utils/request"
import { useQuery } from "@tanstack/react-query"

interface Event {
    name: string
    description: string
    date: string
    start_time: string
    end_time: string
    id: number
}

export interface CreateEventRequest {
    name: string
    description: string
    date: string
    start_time: string
    end_time: string
}

export interface CreateEventResponse {
    name: string
    description: string
    date: string
    start_time: string
    end_time: string
    id: number
}

const CreateEventQuery = (body: CreateEventRequest) => {
  return request<CreateEventRequest, CreateEventResponse>(
    "/api/calendar/cal_save_event",
    {
      method: "POST",
      body
    }
  );
}

export const useCreateEventQuery = (body: CreateEventRequest) => {
  return useQuery<CreateEventResponse>({
    queryKey: ["createEvent", body],
    queryFn: () => CreateEventQuery(body),
    enabled: false,
  })
}


export interface GetEventRequest {
  name: string
}

export interface GetEventResponse {
  event: Event
}

const GetEventQuery = (body: GetEventRequest) => {
  return request<GetEventRequest, GetEventResponse>(
    "/api/calendar/cal_save_event",
    {
      method: "POST",
      body
    }
  );
}

export const useGetEventQuery = (body: GetEventRequest) => {
  return useQuery<GetEventResponse>({
    queryKey: ["getEvent", body],
    queryFn: () => GetEventQuery(body),
    enabled: false,
  })
}


export interface ListTodoResponse {
  eventList: Event[]
}

const ListEventQuery = (body: null) => {
  return request<null, ListTodoResponse>(
    "/api/calendar/list_event",
    {
      method: "POST",
      body
    }
  );
}

export const useListEventQuery = (body: null) => {
  return useQuery<ListTodoResponse>({
    queryKey: ["listTodo", body],
    queryFn: () => ListEventQuery(body),
    enabled: false,
  })
}

export interface DeleteEventRequest {
  id: number;
}

const DeleteEventQuery = (body: DeleteEventRequest) => {
    return request<DeleteEventRequest, null>(
      "/api/calendar/cal_delete_event",
      {
        method: "POST",
        body
      }
    );
}

export const useDeleteEventQuery = (body: DeleteEventRequest) => {
  return useQuery<null>({
    queryKey: ["cal_delete_event", body.id],
    queryFn: () => DeleteEventQuery(body),
    enabled: false,
  })
}
