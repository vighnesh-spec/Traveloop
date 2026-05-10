const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('Traveloop Backend Running');
});

app.post('/signup', (req, res) => {
    const { name, email, password } = req.body;

    const sql = 'INSERT INTO users(name,email,password) VALUES(?,?,?)';

    db.query(sql, [name, email, password], (err, result) => {
        if(err) {
            res.send(err);
        } else {
            res.send('User Registered');
        }
    });
});

app.post('/login', (req, res) => {

    const { email, password } = req.body;

    const sql = 'SELECT * FROM users WHERE email=? AND password=?';

    db.query(sql, [email, password], (err, result) => {

        if(err) {

            res.json({
                success: false,
                message: 'Database Error'
            });

        }
        else {

            if(result.length > 0) {

                res.json({
                    success: true,
                    user: result[0]
                });

            }
            else {

                res.json({
                    success: false,
                    message: 'Invalid Credentials'
                });

            }

        }

    });

});
app.post('/create-trip', (req, res) => {
    const { user_id, trip_name, start_date, end_date, description, budget } = req.body;

    const sql = `INSERT INTO trips(user_id,trip_name,start_date,end_date,description,budget)
                 VALUES(?,?,?,?,?,?)`;

    db.query(sql, [user_id, trip_name, start_date, end_date, description, budget],
    (err, result) => {
        if(err) {
            res.send(err);
        } else {
            res.send('Trip Created');
        }
    });
});

app.get('/trips/:id', (req, res) => {
    const sql = 'SELECT * FROM trips WHERE user_id=?';

    db.query(sql, [req.params.id], (err, result) => {
        if(err) {
            res.send(err);
        } else {
            res.send(result);
        }
    });
});

app.post('/add-itinerary', (req, res) => {
    const { trip_id, city, activity, activity_date, cost } = req.body;

    const sql = `INSERT INTO itinerary(trip_id,city,activity,activity_date,cost)
                 VALUES(?,?,?,?,?)`;

    db.query(sql, [trip_id, city, activity, activity_date, cost],
    (err, result) => {
        if(err) {
            res.send(err);
        } else {
            res.send('Itinerary Added');
        }
    });
});

app.get('/itinerary/:tripid', (req, res) => {
    const sql = 'SELECT * FROM itinerary WHERE trip_id=?';

    db.query(sql, [req.params.tripid], (err, result) => {
        if(err) {
            res.send(err);
        } else {
            res.send(result);
        }
    });
});

app.post('/notes', (req, res) => {
    const { trip_id, note } = req.body;

    const sql = 'INSERT INTO notes(trip_id,note) VALUES(?,?)';

    db.query(sql, [trip_id, note], (err, result) => {
        if(err) {
            res.send(err);
        } else {
            res.send('Note Saved');
        }
    });
});

app.listen(5000, () => {
    console.log('Server running on port 5000');
});
