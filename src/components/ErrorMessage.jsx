import React from "react";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <p className="error-box__icon" aria-hidden="true">⚠️</p>
      <p className="error-box__message">
        {message || "Something went wrong. Please try again."}
      </p>
      {onRetry && (
        <button type="button" className="error-box__retry" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
