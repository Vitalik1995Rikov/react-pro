import { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z
  .object({
    username: z.string().trim().min(1, 'Введите имя пользователя'),
    email: z.string().min(1, 'Введите email').includes('@', 'Email должен содержать @'),
    password: z.string().min(1, 'Введите пароль').min(6, 'Минимум 6 символов'),
    confirmPassword: z.string().min(1, 'Подтвердите пароль'),
    links: z.array(z.object({ url: z.string().url('Некорректный URL') })),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Пароли должны совпадать',
    path: ['confirmPassword'],
  });

export function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { links: [{ url: '' }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'links' });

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
          type="text"
          autoComplete="username"
          required
          aria-invalid={!!errors.username}
          aria-describedby={errors.username ? 'username-error' : undefined}
          {...register('username')}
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
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register('email')}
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
          required
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? 'password-error' : undefined}
          {...register('password', { deps: ['confirmPassword'] })}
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
          required
          aria-invalid={!!errors.confirmPassword}
          aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && (
          <p className="field-error" id="confirmPassword-error" role="alert">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>
      <fieldset>
        <legend>Социальные ссылки</legend>
        {fields.map((field, index) => (
          <div className="form-field" key={field.id}>
            <label htmlFor={field.id}>Ссылка {index + 1}</label>
            <input
              id={field.id}
              type="url"
              placeholder="https://github.com/username"
              aria-invalid={!!errors.links?.[index]?.url}
              aria-describedby={errors.links?.[index]?.url ? `${field.id}-error` : undefined}
              {...register(`links.${index}.url`)}
            />
            {errors.links?.[index]?.url && (
              <p className="field-error" id={`${field.id}-error`} role="alert">
                {errors.links[index].url.message}
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                remove(index);
                setSubmitted(false);
              }}
            >
              Удалить
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => {
            append({ url: '' });
            setSubmitted(false);
          }}
        >
          Добавить ссылку
        </button>
      </fieldset>
      <button type="submit">Зарегистрироваться</button>
      {submitted && <p role="status">Форма успешно проверена</p>}
    </form>
  );
}
