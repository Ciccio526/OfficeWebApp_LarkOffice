import { request } from "../utils/request"
import { useQuery } from "@tanstack/react-query"

export interface Contact {
  uuid: string;
  phoneNum: string;
  name: string;
  email?: string;
}

/* ============================= */
/* CREATE */
/* ============================= */

export interface CreateContactRequest {
  phoneNum: string;
  name: string;
  email?: string;
}

export interface CreateContactResponse {
  uuid: string;
}

const CreateContactQuery = (body: CreateContactRequest) => {
  return request<CreateContactRequest, CreateContactResponse>(
    "/api/contacts/createContact",
    {
      method: "POST",
      body
    }
  );
}

export const useCreateContactQuery = (body: CreateContactRequest) => {
  return useQuery<CreateContactResponse>({
    queryKey: ["createContact", body],
    queryFn: () => CreateContactQuery(body),
    enabled: false,
  })
}

/* ============================= */
/* LIST */
/* ============================= */

const ListContactQuery = (body: null) => {
  return request<null, Contact[]>(
    "/api/contacts/listContact",
    {
      method: "POST",
      body
    }
  );
}

export const useListContactQuery = (body: null) => {
  return useQuery<Contact[]>({
    queryKey: ["listContact", body],
    queryFn: () => ListContactQuery(body),
    enabled: false,
  })
}

/* ============================= */
/* DELETE */
/* ============================= */

export interface DeleteContactRequest {
  uuid: string;
}

const DeleteContactQuery = (body: DeleteContactRequest) => {
  return request<DeleteContactRequest, null>(
    "/api/contacts/deleteContact",
    {
      method: "POST",
      body
    }
  );
}

export const useDeleteContactQuery = (body: DeleteContactRequest) => {
  return useQuery<null>({
    queryKey: ["deleteContact", body],
    queryFn: () => DeleteContactQuery(body),
    enabled: false,
  })
}

/* ============================= */
/* UPDATE */
/* ============================= */

export interface UpdateContactRequest {
  uuid: string;
  phoneNum: string;
  name: string;
  email?: string;
}

const UpdateContactQuery = (body: UpdateContactRequest) => {
  return request<UpdateContactRequest, null>(
    "/api/contacts/updateContact",
    {
      method: "POST",
      body
    }
  );
}

export const useUpdateContactQuery = (body: UpdateContactRequest) => {
  return useQuery<null>({
    queryKey: ["updateContact", body],
    queryFn: () => UpdateContactQuery(body),
    enabled: false,
  })
}