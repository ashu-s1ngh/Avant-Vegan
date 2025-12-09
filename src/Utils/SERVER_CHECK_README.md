# Server Dependency Check

This utility makes the frontend dependent on the backend server being running.

## How It Works

The frontend checks if the server is alive by sending a simple HEAD request to the server URL. No API endpoints are needed - it just checks if the server responds.

## Configuration

### For This Project

Set in `.env`:
```
REACT_APP_SERVER_URL=http://localhost:4000
```

### For Other Projects

1. Copy `src/Utils/api.js` to your project
2. Set `REACT_APP_SERVER_URL` in your `.env` file to your server URL
3. Import and use `checkServerHealth()` in your App component

## Usage Example

```javascript
import { checkServerHealth } from './Utils/api';

async componentDidMount() {
  const result = await checkServerHealth();
  
  if (result.success) {
    // Server is running - proceed
  } else {
    // Server is not running - show error
    console.log(result.error);
  }
}
```

## Customization

In `src/Utils/api.js`, modify:
- `serverURL`: Change the server address
- `timeout`: Change connection timeout (default: 5000ms)
