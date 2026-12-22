import { useState } from "react";

const initialValues = { fullName: "", phone: "", address: "", city: "" };

function validate(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = "Full name is required.";
  if (!/^[0-9+\s-]{8,15}$/.test(values.phone.trim()))
    errors.phone = "Enter a valid phone number.";
  if (!values.address.trim()) errors.address = "Address is required.";
  if (!values.city.trim()) errors.city = "City is required.";
  return errors;
}

function Field({ label, name, value, onChange, error, type = "text" }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={`w-full rounded-md border px-4 py-3 outline-none focus:ring-2 ${
          error
            ? "border-red-400 focus:ring-red-200"
            : "border-gray-300 focus:border-indigo-600 focus:ring-indigo-200"
        }`}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function CheckoutForm({ defaultName = "", loading, error, onSubmit }) {
  const [values, setValues] = useState({
    ...initialValues,
    fullName: defaultName,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit(values);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-xl bg-white p-6 shadow-sm"
    >
      <h2 className="font-condensed text-2xl font-bold">Shipping details</h2>

      <Field
        label="Full name"
        name="fullName"
        value={values.fullName}
        onChange={handleChange}
        error={errors.fullName}
      />
      <Field
        label="Phone"
        name="phone"
        type="tel"
        value={values.phone}
        onChange={handleChange}
        error={errors.phone}
      />
      <Field
        label="Address"
        name="address"
        value={values.address}
        onChange={handleChange}
        error={errors.address}
      />
      <Field
        label="City"
        name="city"
        value={values.city}
        onChange={handleChange}
        error={errors.city}
      />

      <div className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
        Payment method: <b>Cash on delivery</b>
      </div>

      {error && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="rounded-md bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Placing order..." : "Place order"}
      </button>
    </form>
  );
}

export default CheckoutForm;
