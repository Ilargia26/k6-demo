import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

// Cargar usuarios desde CSV correctamente
const users = new SharedArray('users', function () {
    return open('../data/users2.csv')
        .split('\n')
        .filter(line => line.trim() !== '')
        .map(line => {
            const [username, password] = line.split(',');
            return {
                username: username.trim(),
                password: password.trim()
            };
        });
});

export let options = {
    vus: 20,
    duration: '1m',
    thresholds: {
        http_req_duration: ['p(95)<1500'],
        http_req_failed: ['rate<0.03'],
    },
};

export default function () {
    const user = users[Math.floor(Math.random() * users.length)];

    const payload = JSON.stringify({
        username: user.username,
        password: user.password,
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const res = http.post('https://fakestoreapi.com/auth/login', payload, params);

    check(res, {
        'status 200': (r) => r.status === 200,
        'response < 1.5s': (r) => r.timings.duration < 1500,
    });

    sleep(0.1); // reducido para aumentar TPS
}
