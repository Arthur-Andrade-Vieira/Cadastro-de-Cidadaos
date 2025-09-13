const http = require('http');
const fs = require('fs');
const path = require('path');
const Citizen = require('./src/citizen');
const CitizenRepository = require('./src/citizenRepository');
const { validateCpf } = require('./src/cpfValidator');

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && (req.url === '/' || req.url.startsWith('/public'))) {
        let filePath = req.url === '/' ? '/public/index.html' : req.url;
        const fullPath = path.join(__dirname, filePath);
        const extname = String(path.extname(fullPath)).toLowerCase();
        const mimeTypes = {
            '.html': 'text/html',
            '.js': 'text/javascript',
            '.css': 'text/css',
        };
        const contentType = mimeTypes[extname] || 'application/octet-stream';

        fs.readFile(fullPath, (error, content) => {
            if (error) {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content, 'utf-8');
            }
        });
    } 
    else if (req.url === '/citizens' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const { fullName, cpf } = JSON.parse(body);

                if (!validateCpf(cpf)) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    return res.end(JSON.stringify({ message: 'CPF inválido.' }));
                }

                const citizen = new Citizen(fullName, cpf);
                CitizenRepository.add(citizen);

                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Cidadão cadastrado com sucesso!', citizen }));
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: error.message }));
            }
        });
    } 
    else if (req.url.startsWith('/citizens/search') && req.method === 'GET') {
        const url = new URL(req.url, `http://${req.headers.host}`);
        const searchTerm = url.searchParams.get('q');
        
        if (!searchTerm) {
             res.writeHead(400, { 'Content-Type': 'application/json' });
             return res.end(JSON.stringify({ message: 'Termo de busca é obrigatório.' }));
        }

        const results = CitizenRepository.findByCpfOrName(searchTerm);

        if (results.length > 0) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(results));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Cidadão não encontrado' }));
        }
    } 
    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Rota não encontrada' }));
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});