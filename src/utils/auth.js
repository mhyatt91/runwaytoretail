const USERS_KEY = "users";
const SESSION_KEY = "user";

const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

const removePassword = ({ password, confirmPassword, ...user }) => user;

export const registerUser = (values) => {
  const users = getUsers();
  const username = values.username || values.email;

  if (users.some((u) => u.username === username)) {
    throw new Error("That account already exists");
  }

  const newUser = {
    ...values,
    username,
    designerId: String(Math.floor(10000 + Math.random() * 90000)),
  };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));

  return removePassword(newUser);
};

export const authenticateUser = ({ username, password }) => {
  const user = getUsers().find(
    (u) => u.username === username && u.password === password,
  );
  if (!user) throw new Error("Incorrect username or password");
  return removePassword(user);
};

export const saveSession = (user) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  localStorage.setItem("jwt", "local-session"); // placeholder, not a real token
};

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem("jwt");
};

export const getSessionUser = () =>
  JSON.parse(localStorage.getItem(SESSION_KEY) || "{}");
