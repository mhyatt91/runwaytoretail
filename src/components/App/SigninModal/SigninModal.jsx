import { useState } from "react";

const SigninModal = ({ isOpen, onSignin, onClose }) => {
  const defaultValues = {
    username: "",
    password: "",
  };

  const { values, handleChange, setValues } = useForm(defaultValues);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSignin(values);
  };
};

export default SigninModal;
