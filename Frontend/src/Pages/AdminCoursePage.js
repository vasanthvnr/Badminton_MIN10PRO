import React, { useState, useEffect } from "react";
import "admin-lte/dist/css/adminlte.min.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash, faPlus } from "@fortawesome/free-solid-svg-icons";
import { Modal, Button } from "react-bootstrap"; 
import "../Styles/AdminCoursePage.css"

function AdminCoursePage() {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState({
    courseName: "",
    description: "",
    oldPrice: "",
    newPrice: "",
    image: null, // Changed to null for handling file upload
    video: null, // Changed to null for handling file upload
  });
  const [editCourse, setEditCourse] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(""); // For error handling

  // Fetch courses when component is mounted
  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:8000/api/courses");
        if (!response.ok) {
          throw new Error("Error fetching courses");
        }
        const data = await response.json();
        setCourses(data);
      } catch (err) {
        setErrorMessage(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // Add new course
  const handleAddCourse = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("courseName", newCourse.courseName);
    formData.append("description", newCourse.description);
    formData.append("oldPrice", newCourse.oldPrice);
    formData.append("newPrice", newCourse.newPrice);
    if (newCourse.image) formData.append("image", newCourse.image);
    if (newCourse.video) formData.append("video", newCourse.video);

    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/api/courses", {
        method: "POST",
        body: formData,
      });
      if (response.ok) {
        const addedCourse = await response.json();
        setCourses([...courses, addedCourse]);
        setShowModal(false);
        resetCourseForm();
      } else {
        throw new Error("Error adding course");
      }
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Set course details for editing
  const handleEditCourse = (course) => {
    setEditCourse(course);
    setNewCourse({
      courseName: course.courseName,
      description: course.description,
      oldPrice: course.oldPrice,
      newPrice: course.newPrice,
      image: null, // Resetting to null, we handle file upload for edit too
      video: null, // Resetting to null, we handle file upload for edit too
    });
    setShowModal(true);
  };

  // Update course details
  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("courseName", newCourse.courseName);
    formData.append("description", newCourse.description);
    formData.append("oldPrice", newCourse.oldPrice);
    formData.append("newPrice", newCourse.newPrice);
    if (newCourse.image) formData.append("image", newCourse.image);
    if (newCourse.video) formData.append("video", newCourse.video);

    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:8000/api/courses/${editCourse._id}`,
        {
          method: "PUT",
          body: formData,
        }
      );
      if (response.ok) {
        const updatedCourse = await response.json();
        setCourses(
          courses.map((course) =>
            course.id === updatedCourse.id ? updatedCourse : course
          )
        );
        setShowModal(false);
        resetCourseForm();
        setEditCourse(null);
      } else {
        throw new Error("Error updating course");
      }
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete course
  const handleDeleteCourse = async (courseId) => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:8000/api/courses/${courseId}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) {
        setCourses(courses.filter((course) => course._id !== courseId));
      } else {
        throw new Error("Error deleting course");
      }
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Reset form after adding or editing
  const resetCourseForm = () => {
    setNewCourse({
      courseName: "",
      description: "",
      oldPrice: "",
      newPrice: "",
      image: null,
      video: null,
    });
  };

  return (
    <div className="admin-course-page">
      <h1 className="text-center m-3">Admin Course Page</h1>
      <div className="mb-3 text-end p-3">
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <FontAwesomeIcon icon={faPlus} /> New Course
        </Button>
      </div>

      {/* Loading and Error Messages */}
      {loading && <p>Loading...</p>}
      {errorMessage && <p className="text-danger">{errorMessage}</p>}

      {/* AdminLTE Table for Courses */}
      <div className="card">
        <div className="card-body">
          <table className="table table-bordered table-hover">
            <thead className="text-center">
              <tr>
                <th>Title</th>
                <th>Image</th>
                <th>Video</th>
                <th>Description</th>
                <th>Old Price</th>
                <th>New Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {courses.map((course) => (
                <tr key={course.id}>
                  <td>{course.courseName}</td>
                  <td>
                    {/* Image from the 'uploads' folder */}
                    {course.image && (
                      <img
                        style={{
                          width: "100px",
                          height: "auto",
                          objectFit: "cover",
                        }}
                        src={`http://localhost:8000/uploads/${course.image}`}
                        alt={course.courseName}
                      />
                    )}
                  </td>
                  <td>
                    {/* Video from the 'uploads' folder */}
                    {course.video && (
                      <video width="10" height="200" controls>
                        <source
                          src={`http://localhost:8000/uploads/${course.video}`}
                          type="video/mp4"
                        />
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </td>
                  <td>{course.description}</td>
                  <td>{course.oldPrice}</td>
                  <td>{course.newPrice}</td>
                  <td>
                    <button
                      className="btn btn-warning"
                      onClick={() => handleEditCourse(course)}
                    >
                      <FontAwesomeIcon icon={faEdit} />
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDeleteCourse(course._id)}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Adding or Editing a Course */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{editCourse ? "Update Course" : "Add New Course"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form
            onSubmit={editCourse ? handleUpdateCourse : handleAddCourse}
            className="course-form text-light"
          >
            <div className="form-group">
              <label>Course Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter course title"
                value={newCourse.courseName}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, courseName: e.target.value })
                }
                required
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                className="form-control"
                placeholder="Enter course description"
                value={newCourse.description}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, description: e.target.value })
                }
                required
              ></textarea>
            </div>
            <div className="form-group">
              <label>Old Price</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter old price"
                value={newCourse.oldPrice}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, oldPrice: e.target.value })
                }
                required
              />
            </div>
            <div className="form-group">
              <label>New Price</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter new price"
                value={newCourse.newPrice}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, newPrice: e.target.value })
                }
                required
              />
            </div>
            <div className="form-group">
              <label>Image</label>
              <input
                type="file"
                className="form-control"
                onChange={(e) =>
                  setNewCourse({
                    ...newCourse,
                    image: e.target.files[0],
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Video</label>
              <input
                type="file"
                className="form-control"
                onChange={(e) =>
                  setNewCourse({
                    ...newCourse,
                    video: e.target.files[0],
                  })
                }
              />
            </div>
            <div className="form-group">
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? "Saving..." : editCourse ? "Update Course" : "Add Course"}
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default AdminCoursePage;
