import fs from 'fs';
import https from 'https';
import http from 'http';
import path from 'path';

// 안정적인 이미지 URL 사용 (placeholder 서비스 또는 공개 이미지)
const images = [
    {
        url: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_FMjpg_UX1000_.jpg',
        name: 'shawshank.jpg'
    },
    {
        url: 'https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_FMjpg_UX1000_.jpg',
        name: 'parasite.jpg'
    },
    {
        url: 'https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg',
        name: 'spirited_away.jpg'
    }
];

const dir = './public/images';

if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

function download(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        const protocol = url.startsWith('https') ? https : http;

        protocol.get(url, response => {
            // Follow redirects
            if (response.statusCode === 301 || response.statusCode === 302) {
                download(response.headers.location, dest).then(resolve).catch(reject);
                return;
            }

            response.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log(`✅ Downloaded: ${dest}`);
                resolve();
            });
        }).on('error', err => {
            fs.unlink(dest, () => { });
            console.error(`❌ Error: ${dest} - ${err.message}`);
            reject(err);
        });
    });
}

async function main() {
    for (const img of images) {
        const dest = path.join(dir, img.name);
        try {
            await download(img.url, dest);
        } catch (e) {
            console.error(`Failed: ${img.name}`);
        }
    }
    console.log('Done!');
}

main();
