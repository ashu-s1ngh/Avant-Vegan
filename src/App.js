import React from "react";
import ThemeConfig from "./Theme";
import Router from "./router";
import { checkServerHealth } from "./Utils/api";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      serverConnected: false,
      loading: true,
      error: null,
    };
  }

  async componentDidMount() {
    const result = await checkServerHealth();
    
    if (result.success) {
      this.setState({ 
        serverConnected: true, 
        loading: false 
      });
    } else {
      this.setState({ 
        serverConnected: false, 
        loading: false,
        error: result.error 
      });
    }
  }

  render() {
    const { serverConnected, loading, error } = this.state;

    if (loading) {
      return (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          fontFamily: 'Arial, sans-serif'
        }}>
          <div style={{ textAlign: 'center' }}>
            <h2>Connecting to server...</h2>
            <p>Please wait</p>
          </div>
        </div>
      );
    }

    if (!serverConnected) {
      return (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          fontFamily: 'Arial, sans-serif',
          backgroundColor: '#f5f5f5'
        }}>
          <div style={{
            textAlign: 'center',
            padding: '40px',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ color: '#d32f2f', marginBottom: '20px' }}>
              ⚠️ Server Connection Failed
            </h2>
            <p style={{ color: '#666', marginBottom: '10px' }}>
              Unable to connect to the backend server.
            </p>
            <p style={{ color: '#999', fontSize: '14px', marginBottom: '20px' }}>
              {error}
            </p>
            <p style={{ color: '#666', fontSize: '14px' }}>
              Please ensure the server is running on port 4000
            </p>
            <button 
              onClick={() => window.location.reload()}
              style={{
                marginTop: '20px',
                padding: '10px 20px',
                backgroundColor: '#1976d2',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Retry Connection
            </button>
          </div>
        </div>
      );
    }

    return (
      <ThemeConfig>
        <Router />
      </ThemeConfig>
    );
  }
}

export default App;
