import { Component } from "react";

class ErrorBoundary extends Component {
  state = { hasError: false };

  componentDidCatch(error) {
    // Логируем ошибку
    console.error("ErrorBoundary поймал:", error.message);
    this.setState({ hasError: true });
  }

  render() {
    if (this.state.hasError) {
      // Показываем запасной UI
      return (
        <div style={{
      marginTop: '30px',
      padding: '20px',
      background: '#f0f7ff',
      borderRadius: '8px',
      border: '1px solid #d0e3ff'
    }}>
      <h2 style={{color: "#667eea"}}>Извините, блок Статистика сегодня отдыхает :(</h2>
      
     
            <button 
            onClick={() => this.setState({ hasError: false })}
            style={{
              padding: "8px 16px",
              backgroundColor: "#2196f3",
              color: "white",
              border: "none",
              cursor: "pointer",
              marginTop: '20px'
            }}
          >
            Попробовать снова
          </button>

    </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
