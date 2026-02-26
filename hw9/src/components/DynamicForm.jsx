import React from "react";
import { useForm } from "react-hook-form";
import styles from "./DynamicForm.module.css";

const DynamicForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Данные формы:", data);
    alert("Успешно отправлено!");
  };

  const firstFieldValue = watch("firstField", "");

  const isSecondFieldVisible = firstFieldValue.length > 5;

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.fieldGroup}>
          <label className={styles.label}>First Field</label>
          <input
            {...register("firstField", {
              required: "Это поле обязательно",
              minLength: { value: 6, message: "Минимум 6 символов" },
            })}
            className={errors.firstField ? styles.inputError : styles.input}
          />
          {errors.firstField && (
            <span className={styles.errorText}>
              {errors.firstField.message}
            </span>
          )}
        </div>

        {isSecondFieldVisible && (
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Second Field</label>
            <input
              {...register("secondField", {
                required: "Это поле также нужно заполнить",
              })}
              className={errors.secondField ? styles.inputError : styles.input}
            />
            {errors.secondField && (
              <span className={styles.errorText}>
                {errors.secondField.message}
              </span>
            )}
          </div>
        )}

        <button type="submit" className={styles.submitBtn}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default DynamicForm;
