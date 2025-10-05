// src/component/ErrorBoundary.jsx
import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }; // Update state so fallback UI shows
  }

  componentDidCatch(error, info) {
    console.error("Error caught by ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 bg-red-600 text-white">
          <h1>Something went wrong.</h1>
          <p>Please try again or refresh the page.</p>
        </div>
      );
    }

    return this.props.children; // Render children normally if no error
  }
}
