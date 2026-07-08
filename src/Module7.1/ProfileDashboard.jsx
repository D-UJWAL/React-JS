import React from 'react'

function WithUser(WrappedComponent) {
  return (props) => {
    return (
      <div>
        <h1>With user</h1>
        <WrappedComponent {...props} name="virat" city="Delhi" />
      </div>
    );
  };
}

function Profile({ name, city }) {
  return (
    <>
      <h4>My name is {name}</h4>
      <p>I am from {city}</p>
    </>
  );
}
let ProfileDashboard=WithUser(Profile)
export default ProfileDashboard
