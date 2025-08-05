import { baseApi } from "../../baseApi";

export const ecommerceApi = baseApi.injectEndpoints({
   
    endpoints: (build) => (
        {
            // get products
            getProducts: build.query({
                query: ({page, limit}) => `/cars?skip=${page}&limit=${limit}`,
                providesTags: ["cars"]
            }),
            //get product by id
            getProductById : build.query({
                query: (id) => `/cars/${id}`,
                providesTags: ["cars"]
            }),
            //create product 
            createProducts: build.mutation({
                query: ({newCar, accessToken}) => ({
                     method: "POST",
                     url: `/cars`,
                     headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessToken}`
                     },
                     body: newCar
                }),
                invalidatesTags: ["cars"]
            }),
            // update product 
             updateProducts: build.mutation({
                query: ({updateCar, accessToken, id}) => ({
                     method: "PUT",
                     url: `/cars/${id}`,
                     headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessToken}`
                     },
                     body: updateCar
                }),
                invalidatesTags: ["cars"]
            }),
            // delete product 
            deleteProduct: build.mutation({
               query: ({id,accessToken}) => ({
                  method: "DELETE",
                  url: `cars/${id}`,
                  headers: {
                     'Content-Type': 'application/json',
                     'Authorization': `Bearer ${accessToken}`
                  }
               }),
               invalidatesTags: ["cars"]
                
            })
        }
    )
})

export const {
    useGetProductsQuery,
    useGetProductByIdQuery,
    useCreateProductsMutation,
    useUpdateProductsMutation,
    useDeleteProductMutation
} = ecommerceApi;

