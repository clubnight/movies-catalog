import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

const MAX_USERNAME_LENGTH = 12
const MAX_PASSWORD_LENGTH = 10
const MIN_USERNAME_LENGTH = 3
const MIN_PASSWORD_LENGTH = 3

const AuthForm = (props) => {
    const {
        onLogin
    } = props

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [formError, setFormError] = useState('')
    const [errorField, setErrorField] = useState('')
    const [isPasswordVisible, setIsPasswordVisible] = useState(false)

    const handleSubmit = (event) => {
        event.preventDefault()

        setFormError('')

        const normalizedUsername = username.trim()

        if (normalizedUsername.length < MIN_USERNAME_LENGTH ||
            normalizedUsername.length > MAX_USERNAME_LENGTH ||
            normalizedUsername.includes(' ')) {
            setFormError('Введите от 3 до 12 знаков без пробелов')
            setErrorField('username')
            return
        }

        if (!password.trim() || password.includes(' ')) {
            setFormError('Введите пароль без пробелов')
            setErrorField('password')
            return
        }

        if (password.length < MIN_PASSWORD_LENGTH) {
            setFormError('Пароль должен быть не менее 3 символов')
            setErrorField('password')
            return
        }

        if (password.length > MAX_PASSWORD_LENGTH) {
            setFormError(`Пароль не должен быть более ${MAX_PASSWORD_LENGTH} символов`)
            setErrorField('password')
            return
        }

        onLogin(normalizedUsername)
    }

    return (
        <form
            className='header__authorization authorization'
            onSubmit={handleSubmit}
        >
            <div className='authorization__login'>
                <label className="authorization__label visually-hidden" htmlFor="username">Логин</label>
                <input
                    className={`authorization__input-login ${errorField === 'username' ? 'authorization__input-login-error' : ''}`}
                    id='username'
                    type="text"
                    placeholder='Логин'
                    value={username}
                    autoComplete="username"
                    onChange={event => {
                        const value = event.target.value
                        setUsername(value)

                        if (value.trim().length > MAX_USERNAME_LENGTH) {
                            setFormError(`Максимальная длина логина — ${MAX_USERNAME_LENGTH} символов`)
                            setErrorField('username')
                        } else if (
                            errorField === 'username' &&
                            value.trim().length >= MIN_USERNAME_LENGTH &&
                            value.trim().length <= MAX_USERNAME_LENGTH &&
                            !value.includes(' ')
                        ) {
                            setFormError('')
                            setErrorField('')
                        }
                    }}
                />
            </div>
            <div className='authorization__password'>
                <label className="authorization__label visually-hidden" htmlFor="password">Пароль</label>
                <input
                    className={`authorization__input-password ${errorField === 'password' ? 'authorization__input-password-error' : ''}`}
                    id='password'
                    type={isPasswordVisible ? 'text' : 'password'}
                    placeholder='Пароль'
                    value={password}
                    autoComplete="current-password"
                    onChange={event => {
                        const value = event.target.value
                        setPassword(value)

                        if (value.length > MAX_PASSWORD_LENGTH) {
                            setFormError(`Пароль не должен быть более ${MAX_PASSWORD_LENGTH} символов`)
                            setErrorField('password')
                        } else if (
                            errorField === 'password' &&
                            value.length >= MIN_PASSWORD_LENGTH &&
                            value.length <= MAX_PASSWORD_LENGTH &&
                            !value.includes(' ')
                        ) {
                            setFormError('')
                            setErrorField('')
                        }
                    }}
                />
                {password.length > 0 && (
                    <button
                        className="authorization__password-toggle"
                        type="button"
                        aria-label={isPasswordVisible
                            ? 'скрыть пароль'
                            : 'показать пароль'}
                        onClick={() => {
                            setIsPasswordVisible(prev => !prev)
                        }}
                    >
                        {isPasswordVisible
                            ? <Eye
                                className="authorization__toggle-icon"
                                size={16}
                            />
                            : <EyeOff
                                className="authorization__toggle-icon"
                                size={16}
                            />
                        }
                    </button>
                )}
            </div>
            <button
                className="authorization__button"
                type="submit"
                aria-label="авторизоваться"
                disabled={
                    username.trim().length < MIN_USERNAME_LENGTH ||
                    username.trim().length > MAX_USERNAME_LENGTH ||
                    username.includes(' ') ||
                    password.length < MIN_PASSWORD_LENGTH ||
                    password.length > MAX_PASSWORD_LENGTH ||
                    password.includes(' ')
                }
            >
                Авторизоваться
            </button>
            {formError && (
                <p className="authorization__error">
                    {formError}
                </p>
            )}
        </form>
    )
}

export default AuthForm