import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_CAR_BASE_URL,
//   prepareHeaders: (headers, { getState }) => {
//     const token = getState().auth.token
//     // If we have a token set in state, let's assume that we should be passing it.
//     if (token) {
//       headers.set('authorization', `Bearer ${token}`)
//     }
//     return headers
//   },
})

export const baseApi = createApi({
   reducerPath: "baseApi",
   baseQuery,
   endpoints: () => ({})
})
