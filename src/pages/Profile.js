import { useSelector } from "react-redux";
import useFetch from "../hooks/useFetch";
import { getUserProfile } from "../api/authApi";
import Spinner from "../components/ui/Spinner";
import ErrorMessage from "../components/ui/ErrorMessage";

function Field({ label, value }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-sm text-gray-500">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function Profile() {
  const user = useSelector((state) => state.auth.user);

  const { data, loading, error } = useFetch(
    () => getUserProfile(user.id),
    [user.id],
  );

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-sm">
        <img
          src={user.image}
          alt=""
          className="h-20 w-20 rounded-full bg-gray-100"
        />
        <div>
          <h1 className="font-condensed text-3xl font-bold">
            {user.firstName} {user.lastName}
          </h1>
          <p className="text-gray-500">@{user.username}</p>
        </div>
      </div>

      <section className="mt-6 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="font-condensed text-2xl font-bold">Account details</h2>

        {loading && <Spinner />}
        {error && <ErrorMessage message={error} />}

        {data && (
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Email" value={data.email} />
            <Field label="Phone" value={data.phone} />
            <Field label="Age" value={data.age} />
            <Field label="Gender" value={data.gender} />
            <Field label="Birth date" value={data.birthDate} />
            <Field
              label="Location"
              value={
                data.address
                  ? `${data.address.city}, ${data.address.country}`
                  : null
              }
            />
            <Field label="Company" value={data.company?.name} />
            <Field label="Job title" value={data.company?.title} />
          </dl>
        )}
      </section>
    </div>
  );
}

export default Profile;
