import React, { useState, useCallback } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { Link, useParams } from "react-router-dom";
import Select from "react-select";
import { createEmployee, updateEmployee } from "../feature/employee/employeeSlice";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  password: "",
  age: "",
  gender: "",
  department: "",
  interests: [],
  birthDate: "",
  skills: [],
  photo: null,
};

const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  mobile: Yup.string().required("Mobile is required"),
  password: Yup.string().required("Password is required"),
  age: Yup.number().required("Age is required"),
  gender: Yup.string().oneOf(["Male", "Female"]).required("Gender is required"),
  department: Yup.string().required("Department is required"),
  interests: Yup.array().min(1, "Select at least one interest"),
  birthDate: Yup.string().required("Birth date is required"),
  skills: Yup.array().min(1, "Select at least one skill"),
});

const skillsOptions = [
  { value: "React", label: "React" },
  { value: "Node", label: "Node" },
  { value: "MySQL", label: "MySQL" },
  { value: "TypeScript", label: "TypeScript" },
  { value: "Redux", label: "Redux" },
];

export default function CreateEmployee() {
  const [formData, setFormData] = useState(initialValues);
  const dispatch = useDispatch();
  const { id } = useParams(); // optional: for edit later

  const {
    firstName,
    lastName,
    email,
    mobile,
    password,
    age,
    gender,
    department,
    interests,
    birthDate,
    skills,
    photo,
  } = formData;

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleInterestChange = useCallback((e) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      interests: checked ? [...prev.interests, value] : prev.interests.filter((i) => i !== value),
    }));
  }, []);

  const handleSkillsChange = useCallback((selected) => {
    setFormData((prev) => ({ ...prev, skills: selected || [] }));
  }, []);

  const handleFileChange = useCallback((e) => {
    const f = e.target.files[0];
    setFormData((prev) => ({ ...prev, photo: f || null }));
  }, []);

  // <-- IMPORTANT: Formik will call this with (values, actions)
  const handleSubmit = (values, actions) => {
    // We use local formData (keeps same behavior as your previous code)
    if (
      !firstName ||
      !lastName ||
      !email ||
      !mobile ||
      !password ||
      !age ||
      !gender ||
      !department ||
      interests.length === 0 ||
      !birthDate ||
      skills.length === 0
    ) {
      alert("Please Fill All Fields.");
      actions.setSubmitting(false);
      return;
    }

    const fd = new FormData();
    fd.append("firstName", firstName);
    fd.append("lastName", lastName);
    fd.append("email", email);
    fd.append("mobile", mobile);
    fd.append("password", password);
    fd.append("age", age);
    fd.append("gender", gender);
    fd.append("department", department);
    fd.append("interests", interests.join(","));
    fd.append("birthDate", birthDate);
    const skillsValues = skills.map((s) => s.value);
    fd.append("skills", skillsValues.join(","));
    if (photo) fd.append("photo", photo);

    if (!id) {
      dispatch(createEmployee(fd))
        .then(() => {
          setFormData(initialValues);
          actions.resetForm();
          alert("Employee Created Successfully.");
        })
        .catch((err) => {
          const msg = err?.response?.data || "Failed to create employee";
          alert(msg);
        })
        .finally(() => actions.setSubmitting(false));
    } else {
      dispatch(updateEmployee({ id, formData: fd }))
        .then(() => {
          alert("Employee Updated Successfully.");
        })
        .catch((err) => {
          const msg = err?.response?.data || "Failed to update employee";
          alert(msg);
        })
        .finally(() => actions.setSubmitting(false));
    }
  };

  return (
    <div>
      <div className="flex flex-row justify-center mt-[12px]">
        <h1 className="text-[28px] font-bold">Create Employee</h1>
      </div>

      <div className="flex flex-row justify-center max-w-[720px] my-[18px] mx-auto">
        <Formik initialValues={formData} enableReinitialize validationSchema={validationSchema} onSubmit={handleSubmit}>
          <Form>
            {/* First name */}
            <label htmlFor="firstName">First Name:- </label>
            <Field name="firstName" value={firstName} onChange={handleChange} className="border" />
            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="firstName" />
            </div>
            <br />

            {/* Last name */}
            <label htmlFor="lastName">Last Name:- </label>
            <Field name="lastName" value={lastName} onChange={handleChange} className="border" />
            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="lastName" />
            </div>
            <br />

            {/* Email */}
            <label htmlFor="email" className="mr-[35px]">Email:- </label>
            <Field name="email" type="email" value={email} onChange={handleChange} className="border" />
            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="email" />
            </div>
            <br />

            {/* Mobile */}
            <label htmlFor="mobile">Mobile:- </label>
            <Field name="mobile" value={mobile} onChange={handleChange} className="border" />
            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="mobile" />
            </div>
            <br />

            {/* Password */}
            <label htmlFor="password">Password:- </label>
            <Field name="password" type="password" value={password} onChange={handleChange} className="border" />
            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="password" />
            </div>
            <br />

            {/* Age */}
            <label htmlFor="age">Age:- </label>
            <Field name="age" type="number" value={age} onChange={handleChange} className="border" />
            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="age" />
            </div>
            <br />

            {/* Gender */}
            <label>Gender:- </label>
            <label className="ml-[8px]">
              <input type="radio" name="gender" value="Male" checked={gender === "Male"} onChange={handleChange} />Male
            </label>

            <label className="ml-[8px]">
              <input type="radio" name="gender" value="Female" checked={gender === "Female"} onChange={handleChange} />Female
            </label>

            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="gender" />
            </div>
            <br />

            {/* Department */}
            <label htmlFor="department">Department:- </label>
            <Field as="select" name="department" value={department} onChange={handleChange} className="border">
              <option value="">-- Select --</option>
              <option value="Manager">Manager</option>
              <option value="Developer">Developer</option>
              <option value="Tester">Tester</option>
              <option value="HR">HR</option>
              <option value="Sales">Sales</option>
            </Field>

            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="department" />
            </div>
            <br />

            {/* Interests */}
            <label>Interests:- </label>
            <label className="ml-[8px]">
              <input type="checkbox" value="Sports" checked={interests.includes("Sports")} onChange={handleInterestChange} />Sports
            </label>

            <label className="ml-[8px]">
              <input type="checkbox" value="Coding" checked={interests.includes("Coding")} onChange={handleInterestChange} />Coding
            </label>

            <label className="ml-[8px]">
              <input type="checkbox" value="Reading" checked={interests.includes("Reading")} onChange={handleInterestChange} />Reading
            </label>

            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="interests" />
            </div>
            <br />

            {/* Birthdate */}
            <label htmlFor="birthDate">Birthdate:- </label>
            <Field name="birthDate" type="date" value={birthDate} onChange={handleChange} />
            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="birthDate" />
            </div>
            <br />

            {/* Skills Multi Select Drop Down */}
            <label>Skills:- </label>
            <div className="max-w-[400px] mb-[8px]">
              <Select isMulti options={skillsOptions} value={skills} onChange={handleSkillsChange} />
            </div>

            <div className="text-red-500 text-[12px]">
              <ErrorMessage name="skills" />
            </div>
            <br />

            {/* Photo Upload */}
            <label>Photo:- </label>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            <br />
            <br />

            {/* Buttons */}
            <div>
              <button type="submit">Submit</button>

              <Link to="/" className="ml-[8px]">
                <button type="button">Cancel</button>
              </Link>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
