import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")

    const { loading, handleRegister } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        const err = await handleRegister({ username, email, password })
        if (err) return setError(err)
        navigate("/")
    }

    if (loading) {
        return (<main className='loading-screen' aria-busy="true"><h1>Loading...</h1></main>)
    }

    return (
        <AuthLayout
            title="Create an account"
            subtitle="Enter your details below to get started."
            artTitle="Build something amazing today."
            artText="Start your journey with us and bring your ideas to life.">
            <form onSubmit={handleSubmit}>
                {error && <p className="form-error" role="alert">{error}</p>}
                <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input
                        value={username}
                        onChange={(e) => { setUsername(e.target.value) }}
                        type="text" id="username" name='username' autoComplete="username" required
                        placeholder='Enter your username' />
                </div>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input
                        value={email}
                        onChange={(e) => { setEmail(e.target.value) }}
                        type="email" id="email" name='email' autoComplete="email" required
                        placeholder='Enter email address' />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                        value={password}
                        onChange={(e) => { setPassword(e.target.value) }}
                        type="password" id="password" name='password' autoComplete="new-password" required
                        placeholder='Password' />
                </div>

                <button type="submit" className='button primary-button'>Register</button>
            </form>

            <p className="auth-switch">Already have an account? <Link to={"/login"}>Login</Link></p>
        </AuthLayout>
    )
}

export default Register
