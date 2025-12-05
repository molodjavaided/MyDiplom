
import { createStore, applyMiddleware, compose } from 'redux'
import { thunk } from 'redux-thunk';
import { rootReducer } from './reducers/root-reducer'
import { cartMiddleware } from './middleware/cart-middleware';
// import { authReducer } from "./slices";

// export const store = configureStore({
//   reducer: {
//     authorization: authReducer,
//   },
// });

export const store = createStore(
  rootReducer,
  compose(applyMiddleware(thunk, cartMiddleware))
)