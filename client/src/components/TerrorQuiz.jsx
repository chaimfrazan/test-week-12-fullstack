
import { useNavigate } from "react-router";

function TerrorQuiz() {
  const navigate = useNavigate();
  return (
    <div>
      <header>
        <h1 className="header">Home Page</h1>
        <hr />
      </header>
      <div className="block">
        <div className="header-block">
          <h1>כניסת אדמין</h1>
          <hr />
          <h3>שלחו תלונה בצורה אנונימית</h3>
          <button
            className="login"
            type="submit"
            onClick={() => navigate("/admin")}
          >
            התחברות
          </button>
        </div>
      </div>
    </div>
  );
}

export default TerrorQuiz;
