import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";

function LoginModal({ onClose, onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit() {
    if (!email.trim() || !password.trim()) {
      alert("Wpisz email i hasło.");
      return;
    }

    try {
      setIsLoading(true);

      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }

      onLogin();
    } catch (error) {
      console.error(error);

      if (error.code === "auth/invalid-credential") {
        alert("Nieprawidłowy email lub hasło.");
      } else if (error.code === "auth/email-already-in-use") {
        alert("Konto z tym adresem email już istnieje.");
      } else if (error.code === "auth/weak-password") {
        alert("Hasło powinno mieć co najmniej 6 znaków.");
      } else {
        alert("Wystąpił błąd logowania.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function handleResetPassword() {
    if (!email.trim()) {
      alert("Wpisz email, aby zresetować hasło.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      alert("Wysłano link do resetowania hasła.");
    } catch (error) {
      console.error(error);
      alert("Nie udało się wysłać linku resetującego hasło.");
    }
  }

  return (
    <div className="modal-overlay">
      <div className="login-modal" role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose}>
          X
        </button>

        <h2>{mode === "login" ? "Zaloguj się" : "Rejestracja"}</h2>

        <p className="muted">
          {mode === "login"
            ? "Logowanie działa przez Firebase Authentication."
            : "Rejestracja działa przez Firebase Authentication."}
        </p>

        <label className="form-field">
          Email
          <input
            type="email"
            placeholder="email@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>

        <label className="form-field">
          Hasło
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        <button
          className="button-primary full-width"
          onClick={handleSubmit}
          disabled={isLoading}
        >
          {isLoading
            ? "Ładowanie..."
            : mode === "login"
              ? "Zaloguj"
              : "Utwórz konto"}
        </button>

        <div className="modal-links">
          <button
            className="button-link"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
          >
            {mode === "login" ? "Utwórz konto" : "Mam już konto"}
          </button>

          <button className="button-link" onClick={handleResetPassword}>
            Nie pamiętasz hasła?
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginModal;
