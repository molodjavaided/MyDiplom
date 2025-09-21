import { useState } from "react";
import styled from "styled-components";
import { Logo } from "../../components/header/components";

const initialState = {
  login: "",
  password: "",
};

const useStore = () => {
  const [state, setState] = useState(initialState);

  return {
    getState: () => state,
    updateState: (fieldName, newValue) => {
      setState({ ...state, [fieldName]: newValue });
    },
    resetState: () => {
      setState(initialState);
    },
  };
};

const sendData = (formData) => {
  console.log(formData);
};

const RegisterFormContainer = ({ className }) => {
  const { getState, updateState, resetState } = useStore();

  const onSubmit = (event) => {
    event.preventDefault();
    sendData(getState());
  };

  const { login, password } = getState();

  const onChange = ({ target }) => updateState(target.name, target.value);

  return (
    <form onSubmit={onSubmit} className={className}>
      <Logo />
      <input
        type="text"
        name="login"
        value={login}
        placeholder="Придумайте логин"
        onChange={onChange}
      />
      <input
        type="password"
        name="password"
        value={password}
        placeholder="Придумайте пароль"
        onChange={onChange}
      />
      <button type="button" onClick={resetState}>
        Сброс
      </button>
      <button type="submit">Регистрация</button>
    </form>
  );
};

export const RegisterForm = styled(RegisterFormContainer)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  width: 300px;
  margin-top: 50px;
  padding: 20px;
  border-radius: 10px;
  transition: all 0.3s;

  &:hover {
    box-shadow: 10px 10px 10px 10px var(--color-silver);
  }

  & input {
    padding: 10px 15px;
    border-radius: 10px;
    border: none;
    width: 100%;
    background-color: var(--color-silver);

    &::placeholder {
      color: var(--color-black);
      font-family: var(--font-primary);
      letter-spacing: 0.1rem;
    }
  }

  & button {
    font-family: var(--font-primary);
    font-size: 1.3rem;
    letter-spacing: 0.3rem;
    padding: 10px 15px;
    border-radius: 10px;
    border: none;
    width: 100%;

    &:hover {
      background-color: var(--color-black);
      color: var(--color-silver);
    }
  }
`;
