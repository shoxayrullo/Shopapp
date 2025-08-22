import { useForm, type Resolver } from "react-hook-form";
import { setUser } from "../../../features/Slices/UserSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import './EditProfile.scss';
import handsup from '../../../assets/images/hendsup.png';
import type { RootState } from "../../../app/store/store";
import React from "react";
type EditProfil = {
  name: string;
  email: string;
  password: string;
  img?: FileList;
};
const resolver: Resolver<EditProfil> = async (values) => {
  return {
    values: values.password ? values : {},
    errors: !values.password
      ? {
          password: {
            type: "required",
            message: "Это поле обязательно.",
          },
        }
      : {},
  };
};
const EditProfile: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const User = useSelector((state:RootState) => state.user);

  const {
    register,
    handleSubmit,
    watch,
  } = useForm<EditProfil>({
    resolver,
    defaultValues: {
      name: User?.name || "",
      email: User?.email || "",
      password: "", 
    }
  });
  const onSubmit = handleSubmit((values) => {
    const file = values.img?.[0];
    const photoUrl = file ? URL.createObjectURL(file) : User?.img || "";
    dispatch(
      setUser({
        name: values.name,
        email: values.email,
        password: values.password,
        img: photoUrl,
      })
    );
    navigate("/dashboard");
  });
  const file = watch("img")?.[0];
  const preview = file
    ? URL.createObjectURL(file)
    : User?.img || "";

  return (
    <form onSubmit={onSubmit} className="form auth">
      <div className="form_include">
        <p>Редактировать профиль</p>
        <div className="form_include-input">
          <label>Ваше имя</label>
          <input
            {...register("name", { required: "Имя обязательно" })}
            placeholder="Имя"
          />
        </div>
        <div className="form_include-input">
          <label>Ваш email</label>
          <input
            type="email"
            {...register("email", { required: "Email обязателен" })}
            placeholder="Email"
          />
        </div>
        <div className="form_include-input">
          <label>Ваш пароль</label>
          <input
            type="password"
            {...register("password")}
            className="primary-label"
            placeholder="Пароль"
          />
        </div>
        <div className="form_include-input">
          <label>Изменить фото профиля</label>
          <div className="image-upload">
            <label htmlFor="img-upload" className="upload-box">
              {preview ? (
                <img src={preview} alt="Превью" />
              ) : (
                <span className="plus"><img src={handsup} alt="" /></span>
              )}
            </label>
            <input
              id="img-upload"
              type="file"
              accept="image/*"
              {...register("img")}
              style={{ display: "none" }}
            />
          </div>
        </div>
      </div>
      <input type="submit" className="submit_button" />
    </form>
  );
};
export default EditProfile;