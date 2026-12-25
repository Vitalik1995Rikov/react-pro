import { RegistrationForm } from 'features/registration/ui/RegistrationForm';

export function RegistrationPage() {
  return (
    <main className="registration-page">
      <section aria-labelledby="registration-title">
        <h1 id="registration-title">Создайте аккаунт</h1>
        <RegistrationForm />
      </section>
    </main>
  );
}
