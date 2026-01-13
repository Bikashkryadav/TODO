// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { fa0 } from '@fortawesome/free-solid-svg-icons'
// import { Links } from "react-router-dom"
import style from "./style/login.module.css"
const Login = () => {
    return (
        <>
            {/* <FontAwesomeIcon icon={fa0} /> */}
            <div className={style.login}>
                <form className={style.form_container}>
                    <p>Login</p>
                    <div className={style.input_box}>
                        <label htmlFor="username">Username:</label>
                        <input type="text" placeholder="Username" name="username" />
                    </div>
                    <div className={style.input_box}>
                        <label htmlFor="username">Password:</label>
                        <input type="password" placeholder="Password" name="password" />
                    </div>
                    <button className={style.submit}>Login</button>
                    {/* <Links to="signUp">Sign up</Links> */}
                </form>
            </div>
        </>
    )
}
export default Login