import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const apiSlice = createApi({

    reducerPath: 'apiSlice',
    baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_BASE_URL }),
    endpoints: (build) => ({
        getTaskList: build.query({
            query: (query) => `/tasks?${query}`,
        }),
    }),
})


export const { useGetTaskListQuery } = apiSlice