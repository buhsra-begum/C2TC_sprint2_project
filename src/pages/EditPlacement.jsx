import { useEffect, useState } from "react";
import {
  getPlacementById,
  updatePlacement,
} from "../services/placementService";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/common.css";

function EditPlacement() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [placement, setPlacement] = useState({});

  useEffect(() => {
    getPlacementById(id)
      .then((res) => setPlacement(res.data))
      .catch(() => alert("Error loading data"));
  }, []);

  const handleChange = (e) => {
    setPlacement({ ...placement, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    updatePlacement(id, placement)
      .then(() => navigate("/placements"))
      .catch(() => alert("Update failed"));
  };

  return (
    <div className="container">
      <h2>Edit Placement</h2>

      <form className="form" onSubmit={handleUpdate}>
        {Object.keys(placement).map((field) => (
          <div key={field}>
            <label>{field}</label>
            <input
              type="text"
              name={field}
              value={placement[field]}
              onChange={handleChange}
            />
          </div>
        ))}

        <button className="btn">Update</button>
      </form>
    </div>
  );
}

export default EditPlacement;
