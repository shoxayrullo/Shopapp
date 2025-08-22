import { useNavigate } from "react-router-dom";
import FormFooter from "../../../widgets/FormFooter/FormFooter";
import { useForm, type Resolver } from "react-hook-form";
type FormValues = {
    email: string;
    password: string;
    Name: string;
}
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
    }
}


export default function RegistrationForm() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit
    } = useForm<FormValues>({ resolver: resolver })

    const onSubmit = handleSubmit((data) => {
        console.log(JSON.stringify(data))
            ; navigate('/login/auth')
    });


    return (
        <form onSubmit={onSubmit} className="form auth">
            <h2>Регистрация</h2>
            <div className="form_include-input">
                <label>Ваш email</label>
                <input {...register("email", { required: "Email обязателен" })} placeholder="Email" type="email" />
            </div>
            <div className="form_include-input">
                <label>Ваш пароль</label>
                <input {...register("password")} placeholder="Пароль" />
            </div>
            <div className='form_include-input'>
                <label>Ваше имя</label>
                <input {...register('Name')} placeholder="Имя" />
            </div>
            <input type="submit" className="submit_button"/>
            <FormFooter
                to="/login/auth"
                text="Есть акканут?"
                linkName="Войти"
            />
        </form>
    );
}

