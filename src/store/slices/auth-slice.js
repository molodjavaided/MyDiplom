import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { server } from "../../bff"
import { ROLEID } from "../../constants"

export const authorizeUser = createAsyncThunk(
    'auth/authorize',
    async ({login,password}, {rejectWithValue}) => {
    try {
        const response = await server.authorize(login, password)

        if (response.error) {
            return rejectWithValue(response.error)
        }
        return {
            session: response.response,
            user: response.user
        }
    } catch (error) {
        return rejectWithValue(error.message)
    }
  }
)

export const registerUser = createAsyncThunk(
    'auth/register',
    async ({login, password}, {rejectWithValue}) => {
        try {
            const response = await server.register(login, password)
            if (response.error) {
                return rejectWithValue(response.error)
            }
            return {
            session: response.response,
            user: response.user
        }
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: {
            id: null,
            login: null,
            roleId: ROLEID.GUEST,
        },
        session: null,
        error: null,
    },
    reducers: {
        logout: (state) => {
            state.user = {
            id: null,
            login: null,
            roleId: ROLEID.GUEST,
        }
            state.session = null
            state.error = null
        },
        clearError: (state) => {
        state.error = null
        },
        updateUser: (state, action) => {
            state.user = {
                ...state.user,
                ...action.payload
            }
        }
},
extraReducers: (builder) => {
    builder
        .addCase(authorizeUser.pending, (state) => {
            state.error = null
        })
        .addCase(authorizeUser.fulfilled, (state, action) => {
            state.session = action.payload.response
            state.user = action.payload.user
            state.error = null
        })
        .addCase(authorizeUser.rejected, (state, action) => {
            state.error = action.payload
            state.session = null
            state.user = null
        })
        .addCase(registerUser.pending, (state) => {
            state.error = null
        })
        .addCase(registerUser.fulfilled, (state, action) => {
            state.session = action.payload.response
            state.user = action.payload.user
            state.error = null
        })
        .addCase(registerUser.rejected, (state, action) => {
            state.error = action.payload
            state.session = null
            state.user = null
        })
    }
})

export const { logout, clearError } = authSlice.actions

export const authReducer = authSlice.reducer