import React, { useState } from 'react';

const ControlledComponentuseState = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileno: "",
    password: ""
  });
  const [errors, setErrors] = useState({});

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Form Validation
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is Required";
    } else if (formData.name.trim().length < 4) {
      newErrors.name = "Name must be at least 4 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter Valid Email";
    }

    if (!formData.mobileno.trim()) {
      newErrors.mobileno = "Mobile No is Required";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobileno)) {
      newErrors.mobileno = "Enter Valid 10 digit number";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Form Submitted Successfully");
      console.log("Form data", formData);

      setFormData({
        name: "",
        email: "",
        mobileno: "",
        password: ""
      });
    }
  };

  return (
    <div>
      <div className="container border border-primary p-4 mt-3">
        <div className="row col-md-4">
          <h1>Controlled Component</h1>
          <form onSubmit={handleSubmit}>
            <label className="mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
            />
            <span className="text-danger">{errors.name}</span>
            <br />

            <label className="mb-1 mt-2">Email</label>
            <input
              type="text"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
            />
            <span className="text-danger">{errors.email}</span>
            <br />

            <label className="mb-1 mt-2">Mobile No</label>
            <input
              type="text"
              name="mobileno"
              className="form-control"
              value={formData.mobileno}
              onChange={handleChange}
            />
            <span className="text-danger">{errors.mobileno}</span>
            <br />

            <label className="mb-1 mt-2">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
            />
            <span className="text-danger">{errors.password}</span>
            <br />

            <button type="submit" className="btn btn-primary mt-3">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ControlledComponentuseState;
