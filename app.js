const express = require('express');
const app = express();
const port = 3000;

// Middleware stuff
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Character List
let characterList = [
    {id: 1, name: "Chitoge Kirisaki", anime: "Nisekoi", year: "2014", image: "https://avatarfiles.alphacoders.com/293/thumb-1920-293636.jpg"},
    {id: 2, name: "Anna Yanami", anime: "Makeine", year: "2024", image: "https://cdn.rafled.com/anime-icons/images/JbS4PzcbAQX6.jpg"},
    {id: 3, name: "Shouko Nishimiya", anime: "A Silent Voice", year: "2016", image: "https://i.pinimg.com/736x/25/d1/b0/25d1b0caa46fb90b66d6025d78d46895.jpg"},
    {id: 4, name: "Chinatsu Kano", anime: "Blue Box", year: "2024", image: "https://i.pinimg.com/736x/e3/15/20/e31520471fb18dd7ee6ba8332a9d4066.jpg"}
];

// HTML stuff
const headerHTML = `
    <head>
        <title>Character Archives</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
        <style>
            body { background-color: #0a3821; color: white; }
            .card { background-color: #1e1e1e; color: white; }
            .navbar { background-color:rgb(1, 28, 14); }
            .btn-danger, .btn-primary { margin-left: 5px;  }
            h1 { font-size: 4em; }
            p { font-size: 1.5em; }
        </style>
    </head>
`;


// Home Page
app.get('/', (req, res) => {
    res.send(`
        <html>${headerHTML}
        <body>
            <nav class="navbar navbar-dark px-3">
                <a href="/" class="navbar-brand ms-2">Character Archives</a>
                <div>
                </div>
            </nav>
            <div class="container text-center mt-5">
                <h1>JJ's app</h1>
                <p>Archive of Anime Characters that I like</p>
                <div>
                    <a href="/characters" class="btn btn-outline-light ms-2 d-inline">Characters</a>
                    <a href="/addCharacter" class="btn btn-success ms-2 d-inline">+ Add Character</a>
                </div>
            </div>
        </body></html>
    `);
});


// Character Showcase
app.get('/characters', (req, res) => {
    let cards = characterList.map(character => `
        <div class="col-md-3 mb-4">
            <div class="card">
                <img src="${character.image}" class="card-img-top">
                <div class="card-body">
                    <h5 class="card-title">${character.name}</h5>
                    <p class="card-text">${character.anime} (${character.year})</p>
                    <div class="d-flex">
                    <form action="/editCharacters/${character.id}" method="GET" class="d-inline">
                        <button class="btn btn-outline-light btn-sm" style="font-size: 0.9em; border-color: green; color: rgb(10, 174, 79);">Edit</button>
                    </form>
                    <form action="/confirmDelete/${character.id}" method="GET" class="d-inline ms-auto">
                        <button class="btn btn-danger btn-sm" style="font-size: 0.9em;" type="submit">Delete</button>
                    </form>
                    </div>
                </div>
            </div>
        </div>
    `).join('');                                                                        

    res.send(`<html>${headerHTML}
        <body>
            <nav class="navbar navbar-dark px-3">
                <a href="/" class="navbar-brand ms-2">Character Archives</a>
                <div>
                    <a href="/characters" class="btn btn-outline-light ms-2">Characters</a>
                    <a href="/addCharacter" class="btn btn-success ms-2">+ Add Character</a>
                </div>
            </nav>
            <div class="container mt-4">
                <div class="row">
                    ${cards}
                </div>
            </div>
        </body></html>
    `);
});


// Edit Characters
app.get('/editCharacters/:id', (req, res) => {
    const id = parseInt(req.params.id);
    let character = null;

    for (let i = 0; i < characterList.length; i++) {
        if (characterList[i].id === id) {
            character = characterList[i];
            break;
        }
    }

    if (!character) {
        return res.send(`</html>${headerHTML}
            <body class="d-flex justify-content-center align-items-center">
                <div class="container text-center">
                <p class="mb-4 text-center">Character not found.</p>
                <form action="/characters" method="GET">
                    <button type="submit">Go back</button>
                </form>
                </div>
            </body>
            `)
    }

    res.send(`</html>${headerHTML}
        <body>
            <nav class="navbar navbar-dark px-3">
                <a href="/" class="navbar-brand ms-2">Character Archives</a>
                <div>
                    <a href="/characters" class="btn btn-outline-light ms-2">Characters</a>
                    <a href="/addCharacter" class="btn btn-success ms-2">+ Add Character</a>
                </div>
            </nav>
        
            <div class="container mt-5">
                <h1 class="mb-4">Edit Character Info</h1>
                <form action="/editCharacters/${character.id}" method="POST">
                    <div class="mb-3">
                        <label for="name" class="form-label">Character Name</label>
                        <input type="text" class="form-control" id="name" name="name" value="${character.name}" placeholder="Character name" required>
                    </div>
                    <div class="mb-3">
                        <label for="anime" class="form-label">Anime Name</label>
                        <input type="text" class="form-control" id="anime" name="anime" value="${character.anime}" placeholder="Anime name" required>
                    </div>
                    <div class="mb-3">
                        <label for="year" class="form-label">Release Year</label>
                        <input type="text" class="form-control" id="year" name="year" value="${character.year}" placeholder="Year" required>
                    </div>
                    <div class="mb-3">
                        <label for="image" class="form-label">Character Image URL</label>
                        <input type="text" class="form-control" id="image" name="image" value="${character.image}" placeholder="Image url" required>
                    </div>
                    <button type="submit" class="btn btn-success">Update Character</button>
                </form>

                <form action="/characters" class="mt-3">
                    <button type="submit" class="btn btn-secondary">Back to List</button>
                </form>
            </div>
        </body></html>
        `)
});


// Edit Character POST route 
app.post('/editCharacters/:id', (req, res) => {
    const id = parseInt(req.params.id);
    let name = req.body.name;
    let anime = req.body.anime;
    let year = req.body.year;
    let image = req.body.image;

    for (let i = 0; i < characterList.length; i++) {
        if (characterList[i].id === id) {
            characterList[i].name = name;
            characterList[i].anime = anime;
            characterList[i].year = year;
            characterList[i].image = image;
            break;
        }
    }

    res.redirect('/characters')
})



// Add Characters
app.get('/addCharacter', (req, res) => {
    res.send(`</html>${headerHTML}
        <body>
            <nav class="navbar navbar-dark px-3">
                <a href="/" class="navbar-brand ms-2">Character Archives</a>
                <div>
                    <a href="/characters" class="btn btn-outline-light ms-2">Characters</a>
                    <a href="/addCharacter" class="btn btn-success ms-2">+ Add Character</a>
                </div>
            </nav>
        
            <div class="container mt-5">
                <h1 class="mb-4">Add new Character</h1>
                <form action="/addCharacter" method="POST">
                <div class="mb-3">
                    <label for="name" class="form-label">Character Name</label>
                    <input type="text" class="form-control" id="name" name="name" placeholder="Character name" required>
                </div>
                <div class="mb-3">
                    <label for="anime" class="form-label">Anime Name</label>
                    <input type="text" class="form-control" id="anime" name="anime" placeholder="Anime name" required>
                </div>
                <div class="mb-3">
                    <label for="year" class="form-label">Release Year</label>
                    <input type="number" class="form-control" id="year" name="year" placeholder="Year" required>
                </div>
                <div class="mb-3">
                    <label for="image" class="form-label">Character Image URL</label>
                    <input type="url" class="form-control" id="image" name="image" placeholder="Image url" required>
                </div>
                <button type="submit" class="btn btn-success">Add Character</button>
            </form>
                <form action="/characters" class="mt-3">
                    <button type="submit" class="btn btn-secondary">Back to List</button>
                </form>
            </div>
        </body></html>
        `)
})

// Add Character POST route
app.post('/addCharacter', (req, res) => {
    const newId = characterList.length + 1;
    characterList.push({
        id: newId, 
        name: req.body.name, 
        anime: req.body.anime,
        year: req.body.year,
        image: req.body.image
    });
    res.redirect('/characters');
});



// Confirm Delete
app.get('/confirmDelete/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const character = characterList.find(c => c.id === id);

    if (!character) {
        return res.send('<p>Character not found.</p><a href="/characters">Go back</a>')
    }

    res.send(`</html>${headerHTML}
        <nav class="navbar navbar-dark px-3">
                <a href="/" class="navbar-brand ms-2">Character Archives</a>
                <div>
                    <a href="/characters" class="btn btn-outline-light ms-2">Characters</a>
                    <a href="/addCharacter" class="btn btn-success ms-2">+ Add Character</a>
                </div>
            </nav>
        
        <div class="d-flex justify-content-center">
            <div class="col-md-3 mb-4">
                <div class="card text-center">
                    <img src="${character.image}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${character.name}</h5>
                        <p class="card-text">${character.anime} (${character.year})</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="text-center">
            <b><p>Are you sure you want to delete this?</p></b>
        </div>

        <div class="d-flex justify-content-center align-items-center">
            <form action="/deleteCharacter/${id}" method="POST">
                <button class="btn btn-success mx-3" style="font-size: 1.2em;" type="submit">Yes</button>
            </form>
            <form action="/characters">
                <button class="btn btn-danger mx-3" style="font-size: 1.2em;" type="submit">No</button>
            </form>
        </div>
    `);
});


// Delete Character POST route
app.post('/deleteCharacter/:id', (req, res) => {
    const id = parseInt(req.params.id);
    characterList = characterList.filter(c => c.id !== id);
    res.redirect('/characters');
});


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});



