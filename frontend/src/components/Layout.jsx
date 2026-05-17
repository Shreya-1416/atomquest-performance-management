import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Layout({ children }) {

  return (
    <div className="bg-black min-h-screen">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-6">

          {children}

        </div>

      </div>

    </div>
  );
}

export default Layout;