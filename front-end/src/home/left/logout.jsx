import toast from "react-hot-toast";
import { FiLogOut } from "react-icons/fi";

const Logout = () => {
  async function logout() {
    try {
      const response = await fetch("/api/user/logout", { method: "POST" });
      if (!response.ok) throw new Error(`Logout failed: ${response.status}`);
      localStorage.clear();
      location.reload();
    } catch (error) {
      console.log(error.message);
      toast.error("Couldn't log you out. Please try again.");
    }
  }

  return (
    <button type="button" onClick={logout} aria-label="Log out" title="Log out" className="icon-button">
      <FiLogOut />
    </button>
  );
};

export default Logout;
