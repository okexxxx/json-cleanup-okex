const fs = require('fs');

function processStream() {
    let input = '';
    process.stdin.on('data', chunk => {
        input += chunk;
    });
    process.stdin.on('end', () => {
        try {
            const data = JSON.parse(input);
            if (!Array.isArray(data)) {
                console.error('Input must be a JSON array');
                process.exit(1);
            }

            const map = new Map();
            for (const item of data) {
                if (item && typeof item === 'object' && 'id' in item) {
                    const id = item.id;
                    if (!map.has(id)) {
                        map.set(id, item);
                    }
                }
            }

            const uniqueItems = Array.from(map.values());
            uniqueItems.sort((a, b) => Number(a.id) - Number(b.id));

            process.stdout.write(JSON.stringify(uniqueItems));
        } catch (err) {
            console.error('Invalid JSON:', err.message);
            process.exit(1);
        }
    });
}

processStream();
