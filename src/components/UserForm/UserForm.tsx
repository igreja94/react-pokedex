import { useForm, type SubmitHandler, type SubmitErrorHandler } from 'react-hook-form';
import type { User } from '../../types/user';
import styles from './UserForm.module.css';
import { useWindowPaste } from '../../hooks/useWindowPaste';

type UserFormProps = {
    onUsernameChange: (username: string) => void;
};

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function UserForm({ onUsernameChange }: UserFormProps) {
    const {
        register,
        handleSubmit,
        watch,
        setValue
    } = useForm<User>();

    useWindowPaste((pastedText) => {
        console.log('UserForm received paste:', pastedText);
        setValue('name', pastedText);
    });


    const watchedValues = watch(['name', 'email']);
    const isFormValid = watchedValues[0]?.trim() && watchedValues[1]?.trim();
    
    const onSubmit: SubmitHandler<User> = (data) => {
        onUsernameChange(data.name);
        console.log(data);
    };
    
    const onError: SubmitErrorHandler<User> = (errors) => console.warn(errors);

    return (
        <div className={styles.userForm}>
            <form onSubmit={handleSubmit(onSubmit, onError)}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Name:</label>
                    <input
                        className={styles.input}
                        {...register("name", {
                            required: {
                                value: true,
                                message: "The field 'name' is required!"
                            },
                        })}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Email:</label>
                    <input
                        type="email"
                        className={styles.input}
                        {...register("email", {
                            required: {
                                value: true,
                                message: "The field 'email' is required!"
                            },
                            pattern: {
                                value: EMAIL_REGEX,
                                message: "Please enter a valid email address"
                            }
                        })}
                    />
                </div>
                <div className={styles.btnGroup}>
                    <button type="submit" className={`btn ${styles.submitButton}`} disabled={!isFormValid}>Submit</button>
                </div>
            </form>
        </div>
    );
}
