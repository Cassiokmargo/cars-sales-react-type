import { useContext, type ReactNode } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

interface PrivateProps {
    children: ReactNode;
}

const Private = ({ children }: PrivateProps) => {
    const { signed, loadingAuth } = useContext(AuthContext);

    if (loadingAuth) {
        return <div></div>
    }

    if (!signed) {
        return <Navigate to="/login"/>
    }

  return children;
}

export default Private