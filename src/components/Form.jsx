// src/components/Form.jsx
import { useLocalStorage } from "../hooks/useLocalStorage";

// This component uses our custom hook to store user input data in localStorage.
// That way, even if the page refreshes, the values stay loaded.
function Form() {
  // Create two pieces of state backed by localStorage:
  // "name" and "serviceNumber".
  const [name, setName] = useLocalStorage("name", null);
  const [serviceNumber, setServiceNumber] = useLocalStorage("serviceNumber", null);

  return (
    <>
      <form style={{ display: "flex", flexDirection: "column" }}>
        {/* name field (synced to localStorage under key 'name') */}
        <label htmlFor="name">Name:</label>
        <input
          id="name"
          type="text"
          data-testid="name" // test ID used by vitest
          value={name ?? ""} // show empty string if null
          onChange={(e) => setName(e.target.value)} // update state + localStorage
        />

        {/* service number field (synced to localStorage under key 'serviceNumber') */}
        <label htmlFor="serviceNumber">Service Number:</label>
        <input
          id="serviceNumber"
          type="text"
          data-testid="service"
          value={serviceNumber ?? ""}
          onChange={(e) => setServiceNumber(e.target.value)}
        />
      </form>

      {/* Simple conditional render: show welcome message if name exists */}
      <h4>{name ? `Welcome, ${name}!` : "Enter your name"}</h4>
    </>
  );
}

export default Form;
