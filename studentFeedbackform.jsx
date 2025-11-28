// StudentFeedbackForm.jsx
import React, { useState } from "react";
import "./StudentFeedbackForm.css";

export default function StudentFeedbackForm() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [rating, setRating] = useState("");
  const [comments, setComments] = useState("");
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    let newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!course.trim()) newErrors.course = "Course is required";
    if (!rating) newErrors.rating = "Rating is required";
    if (!comments.trim()) newErrors.comments = "Comments are required";
    if (!file) newErrors.file = "Please upload a file";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSuccess(true);
      console.log({ name, course, rating, comments, file });
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form-box">
        <h2 className="title">Student Feedback Form</h2>

        <div className="field">
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="field">
          <label>Course</label>
          <input type="text" value={course} onChange={(e) => setCourse(e.target.value)} />
          {errors.course && <p className="error">{errors.course}</p>}
        </div>

        <div className="field">
          <label>Rating</label>
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            <option value="">Select rating</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          {errors.rating && <p className="error">{errors.rating}</p>}
        </div>

        <div className="field">
          <label>Comments</label>
          <textarea value={comments} onChange={(e) => setComments(e.target.value)}></textarea>
          {errors.comments && <p className="error">{errors.comments}</p>}
        </div>

        <div className="field">
          <label>Upload File</label>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          {errors.file && <p className="error">{errors.file}</p>}
        </div>

        <button type="submit" className="btn">Submit</button>

        {success && <p className="success">Feedback submitted successfully!</p>}
      </form>
    </div>
  );
}

/* StudentFeedbackForm.css */

/* Main container */
.container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f0f0;
  padding: 20px;
}

/* Form box */
.form-box {
  background: white;
  padding: 25px;
  width: 100%;
  max-width: 420px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.title {
  text-align: center;
  font-size: 24px;
  margin-bottom: 20px;
  font-weight: 600;
}

.field {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

.field label {
  margin-bottom: 6px;
  font-weight: 500;
}

.field input,
.field select,
.field textarea {
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 15px;
}

.btn {
  width: 100%;
  padding: 12px;
  border: none;
  background: #007bff;
  color: white;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
}

.btn:hover {
  background: #0056d2;
}

.error {
  color: red;
  font-size: 13px;
  margin-top: 4px;
}

.success {
  color: green;
  text-align: center;
  margin-top: 10px;
  font-weight: 500;
}
