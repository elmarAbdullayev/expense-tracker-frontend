import { Navigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";


type Props = {
    children:React.ReactNode;
}

function ProtectedRoute({ children }: Props) {

  const { token, isAuthenticated, initialized } =
    useAppSelector((state) => state.auth);


  if (!initialized) {
    return null; // oder Spinner
  }

  if (!token || !isAuthenticated) {
    return <Navigate to="/" replace />;
  }


     return <>{children}</>

}




export default ProtectedRoute;

