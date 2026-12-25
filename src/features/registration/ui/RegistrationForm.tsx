import { useState } from 'react';
import { useForm } from 'react-hook-form';

type RegistrationValues = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationValues>({
    mode: 'onTouched',
    defaultValues: { username: '', email: '', password: '', confirmPassword: '' },
  });

  function onSubmit() {
    setSubmitted(true);
    reset();
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} onChange={() => setSubmitted(false)}>
      <div className="form-field">
        <label htmlFor="username">Имя пользователя</label>
        <input
          id="username"
          autoComplete="username"
          placeholder="Например, alex"
          required
          aria-invalid={!!errors.username}
          aria-describedby={errors.username ? 'username-error' : undefined}
          {...register('username', {
            required: 'Введите имя пользователя',
            validate: (value) => value.trim().length > 0 || 'Введите имя пользователя',
          })}
        />
        {errors.username && (
          <p className="field-error" id="username-error" role="alert">
            {errors.username.message}
          </p>
        )}
      </div>
      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register('email', {
            required: 'Введите email',
            validate: (value) => value.includes('@') || 'Email должен содержать @',
          })}
        />
        {errors.email && (
          <p className="field-error" id="email-error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>
      <div className="form-field">
        <label htmlFor="password">Пароль</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          placeholder="Придумайте пароль"
          required
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? 'password-hint password-error' : 'password-hint'}
          {...register('password', {
            required: 'Введите пароль',
            minLength: { value: 6, message: 'Пароль должен содержать минимум 6 символов' },
            deps: ['confirmPassword'],
          })}
        />
        {errors.password && (
          <p className="field-error" id="password-error" role="alert">
            {errors.password.message}
          </p>
        )}
      </div>
      <div className="form-field">
        <label htmlFor="confirmPassword">Подтверждение пароля</label>
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Повторите пароль"
          required
          aria-invalid={!!errors.confirmPassword}
          aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
          {...register('confirmPassword', {
            required: 'Подтвердите пароль',
            validate: (value, values) => value === values.password || 'Пароли должны совпадать',
          })}
        />
        {errors.confirmPassword && (
          <p className="field-error" id="confirmPassword-error" role="alert">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>
      <button type="submit" disabled={isSubmitting}>
        Зарегистрироваться
      </button>
      {submitted && <p role="status">Форма успешно проверена</p>}
    </form>
  );
}
