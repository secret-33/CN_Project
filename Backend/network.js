import net from "net";

export async function measureLatency(host, port) {
    let total = 0;
    let count = 5;
    let successful = 0;

    for (let i = 0; i < count; i++) {
        const start = Date.now();

        await new Promise((resolve) => {
            const socket = new net.Socket();
            const timeout = setTimeout(() => {
                socket.destroy();
                resolve();
            }, 5000);

            socket.connect(port, host, () => {
                clearTimeout(timeout);
                const latency = Date.now() - start;
                total += latency;
                successful++;
                socket.destroy();
                resolve();
            });

            socket.on("error", () => {
                clearTimeout(timeout);
                resolve();
            });
        });
    }

    return successful > 0 ? Math.round(total / successful) : -1;
}

export function measureThroughput(host, port) {
    return new Promise((resolve) => {
        const socket = new net.Socket();
        const timeout = setTimeout(() => {
            socket.destroy();
            resolve(-1);
        }, 5000);

        socket.connect(port, host, () => {
            clearTimeout(timeout);
            const data = Buffer.alloc(1024 * 100); // 100KB
            const start = Date.now();

            for (let i = 0; i < 50; i++) {
                socket.write(data);
            }

            const end = Date.now();
            socket.destroy();

            const totalBytes = 100 * 50 * 1024;
            const time = (end - start) / 1000;

            const throughput = (totalBytes * 8) / (time * 1e6);
            resolve(throughput.toFixed(2));
        });

        socket.on("error", () => {
            clearTimeout(timeout);
            resolve(-1);
        });
    });
}