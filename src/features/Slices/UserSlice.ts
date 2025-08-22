import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
interface IUserState {
  name: string;
  email: string;
  password: string;
  img:string;
}
const initialState: IUserState = {
  name: "",
  email: "",
  password: "",
  img : "",
};
export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action:PayloadAction<IUserState>) {
      state.name = action.payload.name;
      state.email = action.payload.email;
      state.password = action.payload.password;
      state.img = action.payload.img;
    },
  },
});
export const { setUser } = userSlice.actions;
export default userSlice.reducer;
