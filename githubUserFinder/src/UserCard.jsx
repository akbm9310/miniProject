function UserCard({ user }) {
  const location = user.location || user.location;

  return (
    <div>
      <img
        src={user.avatar_url}
        alt="User Avatar"
        className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-100"
      />
      <h2 className="text-2xl font-bold text-red-700">{user.name}</h2>

      <p className=" text-cyan-300 mt-2 mb-4">{user.bio}</p>
      <div className="flex flex-col">
        <span className="font-bold text-lg text-amber-500">
          {user.followers}
        </span>
        <span className="text-white">Followers</span>
      </div>
      <div>
        <div className="flex flex-col">
          <span className="font-bold text-lg text-amber-500">
            {user.public_repos}
          </span>
          <span className="text-gray-500">Repos</span>
        </div>
      </div>

      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        className="inline-block w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
      >
        View Profile
      </a>
      {user.location && (
        <h1 className=" text-white">Location: {user.location}</h1>
      )}
    </div>
  );
}
export default UserCard;
