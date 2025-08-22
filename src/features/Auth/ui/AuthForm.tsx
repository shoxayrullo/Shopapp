import { useNavigate } from "react-router-dom";
import { useForm, type Resolver } from "react-hook-form";
import FormFooter from "../../../widgets/FormFooter/FormFooter.tsx";
import "./AuthForm.scss";
import axios from "axios";
import { useState } from "react";
import { useAuth } from "../../../app/providers/AuthProvider.tsx";

type FormValues = {
    email: string;
    password: string;
};

const resolver: Resolver<FormValues> = async (values) => {
    return {
        values: values.password ? values : {},
        errors: !values.password
            ? {
                password: {
                    type: "required",
                    message: "This is required.",
                },
            }
            : {},
    };
};

export default function AuthForm() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { register, handleSubmit } = useForm<FormValues>({ resolver });
    const [errorMessage, setErrorMessage] = useState("");

    const onSubmit = handleSubmit(async (values) => {
        try {
            const res = await axios.post("https://dummyjson.com/auth/login", {
                username: values.email,
                password: values.password,
                expiresInMins: 500,
            });


            // @ts-ignore
            login(res.data.token||res.data.accessToken);

            console.log("Авторизация успешна:", res.data);
            navigate("/dashboard"); // либо куда тебе нужно
        } catch (error) {
            console.error("Ошибка авторизации:", error);
            setErrorMessage("Неверный логин или пароль");
        }
    });

    return (
        <form onSubmit={onSubmit} className="form auth">
            <div className="form_include">
                <h2>Вход</h2>
                <div className="form_include-input">
                    <label>Ваш login</label>
                    <input
                        {...register("email", { required: "Email обязателен" })}
                        placeholder="Login"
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
            </div>

            {errorMessage && (
                <p className="error-message" style={{ color: "red", marginTop: "10px" }}>
                    {errorMessage}
                </p>
            )}

            <input type="submit" className="submit_button" />
            <FormFooter
                to="/login/registration"
                text="Нет акканута?"
                linkName="Зарегистрироваться"
            />
        </form>
    );
}
