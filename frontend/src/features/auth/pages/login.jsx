import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/AuthLayout'

const Login = () => {

    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        const err = await handleLogin({ email, password })
        if (err) return setError(err)
        navigate('/')
    }

    if (loading) {
        return (<main className='loading-screen' aria-busy="true"><h1>Loading...</h1></main>)
    }

    return (
        <AuthLayout
            title="Sign in"
            subtitle="Welcome back! Enter your details below."
            artTitle="Build something amazing today."
            artText="Sign in to continue preparing for your next interview.">
            <form onSubmit={handleSubmit}>
                {error && <p className="form-error" role="alert">{error}</p>}
                <div className="input-group">
                    <label htmlFor="email">Email address</label>
                    <input
                        value={email}
                        onChange={(e) => { setEmail(e.target.value) }}
                        type="email" id="email" name='email' autoComplete="email" required
                        placeholder='Your email address' />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                        value={password}
                        onChange={(e) => { setPassword(e.target.value) }}
                        type="password" id="password" name='password' autoComplete="current-password" required
                        placeholder='Password' />
                </div>
                <button type="submit" className='button primary-button'>Sign in</button>
            </form>
            <p className="auth-switch">Don't have an account? <Link to={"/register"}>Sign up</Link></p>
        </AuthLayout>
    )
}

export default Login
