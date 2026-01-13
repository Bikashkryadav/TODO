import React from 'react'
import style from "./style/login.module.css"
function Siginup() {
    return (
        <>
            <div className={style.login}>
                <form className={style.form_container}>
                    <p>Sign Up</p>
                    <div className={style.input_box}>
                        <label htmlFor="username">Username:</label>
                        <input type="text" placeholder="Username" name="username" />
                    </div>
                    <div className={style.input_box}>
                        <label htmlFor="username">Password:</label>
                        <input type="password" placeholder="Password" name="password" />
                    </div>
                    <button className={style.submit}>Sign Up</button>
                    {/* <Links to="signUp">Sign up</Links> */}
                </form>
            </div>
        </>
    )
}

export default Siginup