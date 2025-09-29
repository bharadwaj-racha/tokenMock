'use client'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
export interface Token { id:string; symbol:string; name:string; price:number; change24h:number; liquidity:number; category:string }
type TokensState = { tokens: Token[]; error: string|null }
const initialState: TokensState = { tokens: [], error: null }
const slice = createSlice({ name:'tokens', initialState, reducers: {
  setTokens(state, action: PayloadAction<Token[]>) { console.log('Redux setTokens', action.payload.length); state.tokens = action.payload },
  setError(state, action: PayloadAction<string>) { console.error('Redux setError', action.payload); state.error = action.payload }
}})
export const { setTokens, setError } = slice.actions
export default slice.reducer
