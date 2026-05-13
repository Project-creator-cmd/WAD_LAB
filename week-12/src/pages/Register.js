import React from "react";

export default function Register() {
  return (
    <div>
      <h2>Register Page</h2>

      <form>
        <input type="text" placeholder="Name" /> <br /><br />
        <input type="email" placeholder="Email" /> <br /><br />
        <input type="password" placeholder="Password" /> <br /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}