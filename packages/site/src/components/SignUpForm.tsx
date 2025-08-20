import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import axios from "axios";
import { FormikProps, useFormik } from "formik";
import { useState } from "react";
import { Toast } from "react-frontier";
import * as yup from "yup";

const validationSchema = yup.object({
    username: yup.string().email("Debe ser un correo electrónico válido").required("El correo es requerido"),
    password: yup
        .string()
        .min(6, "La contraseña debe tener al menos 6 caracteres")
        .required("La contraseña es requerida"),
    repeatPassword: yup
        .string()
        .oneOf([yup.ref("password")], "Las contraseñas deben coincidir")
        .required("La confirmación de la contraseña es requerida"),
});

const initialValues = {
    username: "",
    password: "",
    repeatPassword: "",
};

const SignUpForm = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: (values) => {
            submitForm(values, formik);
        },
    });

    const submitForm = async (data: typeof initialValues, formik: FormikProps<typeof initialValues>) => {
        const tid = Toast.show("Registrando…", {
            header: "Registro",
            loading: true,
            infinite: true,
            dismissable: false,
        });
        setLoading(true);
        setError(null);
        await axios
            .post("http://localhost:9801/signup", {
                email: data.username,
                password: data.password,
                repeatPassword: data.repeatPassword,
            })
            .then((res) => {
                Toast.dismiss(tid);
                Toast.success("Registro exitoso", { header: "Registro" });
                setLoading(false);
                formik.resetForm();
            })
            .catch((err) => {
                setLoading(false);
                setError("Favor de validar los campos");
                const msg = err?.response?.data?.[0] || "Revisa tu conexión a Internet";
                Toast.dismiss(tid);
                Toast.error(msg, { header: "Registro" });
            });
    };

    return (
        <Box
            component="form"
            onSubmit={formik.handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: 350, mx: "auto", mt: 4 }}
            autoComplete="off"
        >
            <Typography variant="h6" align="center">
                Crea una cuenta
            </Typography>
            <TextField
                name="username"
                label="Usuario"
                size="small"
                value={formik.values.username}
                onChange={formik.handleChange}
                error={formik.touched.username && Boolean(formik.errors.username)}
                helperText={formik.touched.username && formik.errors.username}
            />
            <TextField
                name="password"
                label="Contraseña"
                size="small"
                type="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                error={formik.touched.password && Boolean(formik.errors.password)}
                helperText={formik.touched.password && formik.errors.password}
            />
            <TextField
                name="repeatPassword"
                label="Repetir Contraseña"
                size="small"
                type="password"
                value={formik.values.repeatPassword}
                onChange={formik.handleChange}
                error={formik.touched.repeatPassword && Boolean(formik.errors.repeatPassword)}
                helperText={formik.touched.repeatPassword && formik.errors.repeatPassword}
            />
            <Button color="primary" loading={loading} variant="contained" type="submit">
                Registrarse
            </Button>
            {error && <Typography color="error">{error}</Typography>}
        </Box>
    );
};

export default SignUpForm;
