
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <header>
        {/* Navbar will be added here */}
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        {/* Footer will be added here */}
      </footer>
    </>
  );
}

export default MainLayout;
