import { Router } from 'express';
import fs from 'fs';
import path from 'path';

const router = Router();

// Define the path to the data file
const dataPath = path.join(__dirname, '../../data/games.json');

interface Game {
    id: number;
    title: string;
    platform: 'PlayStation' | 'Xbox';
    price: number;
    image: string;
    description: string;
}

const getGames = (): Game[] => {
    try {
        const rawData = fs.readFileSync(dataPath, 'utf-8');
        return JSON.parse(rawData);
    } catch (error) {
        console.error("Error reading or parsing games.json:", error);
        return [];
    }
};

// GET /api/games - all games
router.get('/', (req, res) => {
    res.json(getGames());
});

// GET /api/games/playstation
router.get('/playstation', (req, res) => {
    const games = getGames();
    const psGames = games.filter(g => g.platform === 'PlayStation');
    res.json(psGames);
});

// GET /api/games/xbox
router.get('/xbox', (req, res) => {
    const games = getGames();
    const xboxGames = games.filter(g => g.platform === 'Xbox');
    res.json(xboxGames);
});

// GET /api/games/:id
router.get('/:id', (req, res) => {
    const games = getGames();
    const game = games.find(g => g.id === parseInt(req.params.id));
    if (game) {
        res.json(game);
    } else {
        res.status(404).send('Game not found');
    }
});

// Utility function to write data to the file
const writeGames = (games: Game[]) => {
    try {
        fs.writeFileSync(dataPath, JSON.stringify(games, null, 2));
    } catch (error) {
        console.error("Error writing to games.json:", error);
    }
};

// POST /api/games - create a new game
router.post('/', (req, res) => {
    const games = getGames();
    const newGame: Game = {
        id: games.length > 0 ? Math.max(...games.map(g => g.id)) + 1 : 1,
        title: req.body.title,
        platform: req.body.platform,
        price: req.body.price,
        image: req.body.image || '/images/placeholder.jpg',
        description: req.body.description,
    };

    if (!newGame.title || !newGame.platform || newGame.price === undefined || !newGame.description) {
        return res.status(400).send('Missing required fields');
    }

    games.push(newGame);
    writeGames(games);
    res.status(201).json(newGame);
});

// PUT /api/games/:id - update a game
router.put('/:id', (req, res) => {
    const games = getGames();
    const gameIndex = games.findIndex(g => g.id === parseInt(req.params.id));

    if (gameIndex === -1) {
        return res.status(404).send('Game not found');
    }

    const updatedGame = { ...games[gameIndex], ...req.body };
    games[gameIndex] = updatedGame;
    writeGames(games);
    res.json(updatedGame);
});

// DELETE /api/games/:id - delete a game
router.delete('/:id', (req, res) => {
    let games = getGames();
    const gameIndex = games.findIndex(g => g.id === parseInt(req.params.id));

    if (gameIndex === -1) {
        return res.status(404).send('Game not found');
    }

    games = games.filter(g => g.id !== parseInt(req.params.id));
    writeGames(games);
    res.status(204).send(); // No content
});


export default router;
