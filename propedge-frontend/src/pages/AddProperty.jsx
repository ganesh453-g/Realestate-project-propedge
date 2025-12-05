import { useState } from "react";
import "./addProperty.css";

export default function AddProperty() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    type: "House",
    bedrooms: "",
    bathrooms: "",
    area: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitProperty = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/properties/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="add-property-container">
      <h2>Add New Property</h2>

      <form className="property-form" onSubmit={submitProperty}>
        <input name="title" placeholder="Property Title" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" onChange={handleChange} required />

        <input name="price" type="number" placeholder="Price" onChange={handleChange} required />

        <input name="location" placeholder="Location" onChange={handleChange} required />

        <select name="type" onChange={handleChange}>
          <option>House</option>
          <option>Flat</option>
          <option>Land</option>
        </select>

        <input name="bedrooms" type="number" placeholder="Bedrooms" onChange={handleChange} />
        <input name="bathrooms" type="number" placeholder="Bathrooms" onChange={handleChange} />
        <input name="area" type="number" placeholder="Area (sqft)" onChange={handleChange} />

        <button type="submit">Submit Property</button>
      </form>
    </div>
  );
}
