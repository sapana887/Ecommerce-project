function Profile() {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  return (
    <div className="profile-page">
      <h2>My Profile</h2>

      {loggedInUser ? (
        <div className="profile-details">
          <p><strong>Name:</strong> {loggedInUser.fullName}</p>
          <p><strong>Email:</strong> {loggedInUser.email}</p>
        </div>
      ) : (
        <p>Please log in to view your profile.</p>
      )}
    </div>
  );
}

export default Profile;