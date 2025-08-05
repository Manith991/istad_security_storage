// import { configureStore } from "@reduxjs/toolkit";
// import counterReducer from "./feature/counter/counterSlice";
// import { ecommerceApi } from "./feature/car/car";
// import { setupListeners } from "@reduxjs/toolkit/query";

// export const store = configureStore({
//   reducer: {
//     [ecommerceApi.reducerPath]: ecommerceApi.reducer,
//     counter: counterReducer,
//   },
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(ecommerceApi.middleware),
// });
// setupListeners(store.dispatch);

import { configureStore } from "@reduxjs/toolkit"
import { baseApi } from "./baseApi"
import { setupListeners } from "@reduxjs/toolkit/query"
import counterReducer from "./feature/counter/counterSlice"

export const store = configureStore({

   reducer:{
    [baseApi.reducerPath]: baseApi.reducer,
    counter: counterReducer

   },
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
})
setupListeners(store.dispatch)
