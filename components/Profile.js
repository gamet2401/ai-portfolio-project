import { useState, useEffect } from "react";

export default function Profile() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("name");
    const savedBio = localStorage.getItem("bio");

    if (savedName) setName(savedName);
    if (savedBio) setBio(savedBio);
  }, []);

  useEffect(() => {
    localStorage.setItem("name", name);
    localStorage.setItem("bio", bio);
  }, [name, bio]);

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Profile</h2>

      <input
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /><br />

      <textarea
        placeholder="Your Bio"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      /><br />

      <p><b>{name}</b></p>
      <p>{bio}</p>
    </div>
  );
}