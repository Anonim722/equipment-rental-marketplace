import axios from "axios";

const messages: Record<string, string> = {
  DuplicateUserName: "Користувач з таким email уже існує",
  DuplicateEmail: "Користувач з таким email уже існує",
  InvalidEmail: "Некоректний email",
  PasswordTooShort: "Пароль має містити щонайменше 6 символів",
  PasswordRequiresDigit: "Пароль має містити цифру",
  PasswordRequiresLower: "Пароль має містити малу літеру",
  PasswordRequiresUpper: "Пароль має містити велику літеру",
  PasswordRequiresNonAlphanumeric: "Пароль має містити спецсимвол (!@#…)",
    InvalidToken: "Код недійсний або застарів. Запросіть новий",
};

export function getAuthErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) return "Щось пішло не так";
  if (!error.response) return "Сервер недоступний. Перевірте, чи запущено бекенд";
  if (error.response.status === 401) return "Невірний email або пароль";

  const errors = (error.response.data as { errors?: Record<string, string[]> })?.errors;
  if (errors) {
    const list = Object.entries(errors).map(([code, texts]) => messages[code] ?? texts[0]);
    return [...new Set(list)].join(". ");
  }
  return "Щось пішло не так";
}