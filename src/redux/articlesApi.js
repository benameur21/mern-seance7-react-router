import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const articlesApi = createApi({
  reducerPath: 'articlesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000/api' }),
  tagTypes: ['Articles'],
  endpoints: (builder) => ({
    getArticles: builder.query({
      query: () => '/articles',
      providesTags: ['Articles']
    }),
    addArticle: builder.mutation({
      query: (body) => ({
        url: '/articles',
        method: 'POST',
        body
      }),
      invalidatesTags: ['Articles']
    })
  })
});

export const { useGetArticlesQuery, useAddArticleMutation } = articlesApi;