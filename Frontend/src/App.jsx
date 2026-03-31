import React, { useEffect, useState } from 'react'
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const App = () => {

  const [ip, setIp] = useState("");
  const [port, setPort] = useState("");
  const [latency, setLatency] = useState("-");
  const [throughput, setThroughput] = useState("-");
  const [loading, setLoading] = useState(false);
  const [graphData, setGraphData] = useState([]);
  const [bandwidth, setBandwidth] = useState("-");


  useEffect(() => {
    setLatency("-");
    setThroughput("-");
    setBandwidth("-");
    setGraphData([]);
    setProgress(0);
  }, [ip, port]);


  const startTest = async () => {
    setLoading(true);
    setProgress(0);

    try {
      const res = await fetch("http://localhost:5000/test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ host: ip, port }),
      });

      const data = await res.json();

      setLatency(data.latency);
      setThroughput(data.throughput);
      setGraphData((prev) => [
        ...prev,
        { time: prev.length, speed: data.throughput }
      ]);

      // Measure bandwidth
      const bandwidth = await measureBandwidth();
      setBandwidth(bandwidth);
      setProgress(100);
    } catch (error) {
      alert("Unable to connect with backend");
    } finally {
      setLoading(false);
    }
  };

  const measureBandwidth = async () => {
    const data = new Uint8Array(1024 * 500); // 500KB
    const start = performance.now();

    await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: data
    });

    const end = performance.now();
    const time = (end - start) / 1000;
    const bits = data.length * 8;

    return (bits / (time * 1e6)).toFixed(2);
  };

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setProgress((p) => (p < 90 ? p + 10 : p));
      }, 200);

      return () => clearInterval(interval);
    }
  }, [loading]);

  const resetTest = () => {
    setGraphData([]);
    setLatency("-");
    setThroughput("-");
    setBandwidth("-");
    setProgress(0);
  }



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-blue-50 p-6 rounded-2xl shadow-2xl w-100 text-center">
        <h2 className="text-xl font-bold mb-4">Network Tool</h2>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Server IP"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-4"
          placeholder="Port"
          value={port}
          onChange={(e) => setPort(e.target.value)}
        />

        <button
          onClick={startTest}
          className="bg-blue-500 active:bg-green-500 text-white px-4 py-2 rounded w-full">
          {loading ? "testing..." : "start test"}
        </button>

        <button
          onClick={resetTest}
          className="mt-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded w-full"
        >
          Reset
        </button>

        <div className="mt-4">
          <p>Latency: {latency === -1 ? "Failed" : latency} ms</p>
          <p>Throughput: {throughput === -1 ? "Failed" : throughput} Mbps</p>
          <p>Bandwidth: {bandwidth === "-" ? "-" : bandwidth} Mbps</p>
          {(latency === -1 || throughput === -1) && <p className="text-red-500 text-sm mt-2">Connection failed. Check server IP and port.</p>}
        </div>

        <LineChart width={300} height={200} data={graphData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="speed" stroke="#8884d8" />
        </LineChart>

        <div className="w-full bg-gray-200 h-2 mt-3">
          <div
            className="bg-blue-500 h-2"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  )
}

export default App
