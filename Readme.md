# CN_Project - Network Testing Tool

A full-stack web application for measuring network performance metrics including latency, throughput, and bandwidth between client and server connections.

## Features

- **Latency Measurement**: Measures round-trip time to establish TCP connections
- **Throughput Testing**: Calculates data transfer rates by sending test packets
- **Bandwidth Analysis**: Measures upload bandwidth from client to server
- **Real-time Visualization**: Interactive charts showing throughput over time
- **Progress Tracking**: Visual progress indicator during tests
- **Error Handling**: Graceful handling of connection failures

## Tech Stack

### Backend
- **Node.js** with Express.js
- **TCP Sockets** for network measurements
- **CORS** enabled for cross-origin requests

### Frontend
- **React 19** with Vite
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **ESLint** for code quality

## Project Structure

```
CN_Project/
├── Backend/
│   ├── server.js          # Express server with API endpoints
│   ├── network.js         # Network measurement functions
│   └── package.json       # Backend dependencies
└── Frontend/
    ├── src/
    │   ├── App.jsx        # Main React component
    │   ├── main.jsx       # React entry point
    │   └── index.css      # Global styles
    ├── public/            # Static assets
    ├── package.json       # Frontend dependencies
    ├── vite.config.js     # Vite configuration
    └── eslint.config.js   # ESLint configuration
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup
```bash
cd Backend
npm install
```

### Frontend Setup
```bash
cd Frontend
npm install
```

## Usage

### Starting the Backend
```bash
cd Backend
node server.js
```
The backend server will start on `http://localhost:5000`

### Starting the Frontend
```bash
cd Frontend
npm run dev
```
The frontend will be available at `http://localhost:5173` (default Vite port)

### Running Tests
1. Open the frontend in your browser
2. Enter the target server IP address
3. Enter the target port number
4. Click "Start Test" to begin measurements
5. View results for latency, throughput, and bandwidth
6. Use "Reset" to clear results and start over

## API Endpoints

### POST /test
Measures latency and throughput for a given host and port.

**Request Body:**
```json
{
  "host": "192.168.1.1",
  "port": 8080
}
```

**Response:**
```json
{
  "latency": 45,
  "throughput": 12.34
}
```

### POST /upload
Endpoint for bandwidth testing (accepts binary data).

**Response:**
```json
{
  "success": true
}
```

## Network Measurements

### Latency
- Measures the time to establish TCP connections
- Performs 5 attempts and averages successful connections
- Timeout: 5 seconds per attempt
- Returns average latency in milliseconds or -1 if failed

### Throughput
- Sends 100KB data packets (50 packets total)
- Measures time to send all data
- Calculates bits per second, converts to Mbps
- Timeout: 5 seconds
- Returns throughput in Mbps or -1 if failed

### Bandwidth
- Client-side measurement using fetch API
- Sends 500KB of data to /upload endpoint
- Measures upload time and calculates Mbps
- Returns bandwidth in Mbps

## Development

### Backend Scripts
```bash
npm test  # Currently not implemented
```

### Frontend Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License

## Notes

- Ensure the target server allows TCP connections on the specified port
- Firewall settings may affect connection attempts
- For accurate measurements, test on stable network conditions
- The tool measures network performance between the backend server and target host</content>
<parameter name="filePath">c:\Users\PC\Desktop\CN_Project\README.md