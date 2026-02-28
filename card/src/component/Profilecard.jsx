import { motion } from "framer-motion";

const ProfileCard = ({ user, state }) => {
  return (
    <motion.div
      className="card"
      animate={{
        scale: state === "active" ? 1.1 : state === "passed" ? 0.9 : 1,
        opacity: state === "active" ? 1 : state === "passed" ? 0.4 : 0.7
      }}
      transition={{ type: "spring", stiffness: 260, damping: 25 }}
    >
      <img src={user.image} alt={user.name} />

      <h3>
        {user.name}
        {user.verified && <span className="badge">✔</span>}
      </h3>

      <p>{user.role}</p>
    </motion.div>
  );
};

export default ProfileCard;