function Profile({ name, image }) {
  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <img src={image} alt="User" style={{
        width: "150px", height: "150px", borderRadius: "50%", border: "3px solid #3498db"
      }} />
      <p style={{ fontSize: "22px", fontWeight: "bold" }}>{name}</p>
    </div>
  );
}

export default Profile;
