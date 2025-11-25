const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();

// Enable CORS for development
app.use(cors());
app.use(express.json());

// --- DATABASE CONNECTION ---
// We use 'db' as host because if we run this in docker later, it helps. 
// For now, in Codespaces, localhost works if you ran docker-compose up.
const sequelize = new Sequelize('userdb', 'user', 'password', {
    host: 'localhost',
        dialect: 'mysql',
            logging: false
            });

            // --- MODEL DEFINITION ---
            const User = sequelize.define('User', {
                uuid: { type: DataTypes.STRING, unique: true, allowNull: false },
                    name: { type: DataTypes.STRING, allowNull: false },
                        email: { type: DataTypes.STRING, allowNull: false },
                            city: { type: DataTypes.STRING, allowNull: false }
                            });

                            // --- SYNC DB ---
                            sequelize.sync()
                                .then(() => console.log("✅ Database connected & synced"))
                                    .catch(err => console.error("❌ Database connection error:", err));

                                    // --- API ENDPOINTS ---

                                    // 1. FETCH API: Get data from RandomUser and store in DB
                                    app.post('/api/users/fetch', async (req, res) => {
                                        try {
                                                console.log("Fetching data from RandomUser API...");
                                                        const response = await axios.get('https://randomuser.me/api/?results=1000');
                                                                
                                                                        const users = response.data.results.map(u => ({
                                                                                    uuid: u.login.uuid,
                                                                                                name: `${u.name.first} ${u.name.last}`,
                                                                                                            email: u.email,
                                                                                                                        city: u.location.city
                                                                                                                                }));

                                                                                                                                        // Bulk insert (ignore duplicates)
                                                                                                                                                await User.bulkCreate(users, { ignoreDuplicates: true });
                                                                                                                                                        console.log(`Successfully stored ${users.length} users.`);
                                                                                                                                                                
                                                                                                                                                                        res.json({ message: "Users fetched and stored successfully", count: users.length });
                                                                                                                                                                            } catch (error) {
                                                                                                                                                                                    console.error("Fetch error:", error);
                                                                                                                                                                                            res.status(500).json({ error: "Failed to fetch data" });
                                                                                                                                                                                                }
                                                                                                                                                                                                });

                                                                                                                                                                                                // 2. GET API: List users
                                                                                                                                                                                                app.get('/api/users', async (req, res) => {
                                                                                                                                                                                                    try {
                                                                                                                                                                                                            const users = await User.findAll();
                                                                                                                                                                                                                    res.json(users);
                                                                                                                                                                                                                        } catch (error) {
                                                                                                                                                                                                                                res.status(500).json({ error: "Error retrieving users" });
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                    // 3. PUT API: Update user
                                                                                                                                                                                                                                    app.put('/api/users/:uuid', async (req, res) => {
                                                                                                                                                                                                                                        try {
                                                                                                                                                                                                                                                const { name, email, city } = req.body;
                                                                                                                                                                                                                                                        const { uuid } = req.params;
                                                                                                                                                                                                                                                                await User.update({ name, email, city }, { where: { uuid } });
                                                                                                                                                                                                                                                                        res.json({ message: "User updated" });
                                                                                                                                                                                                                                                                            } catch (error) {
                                                                                                                                                                                                                                                                                    res.status(500).json({ error: "Update failed" });
                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                        const PORT = 3000;
                                                                                                                                                                                                                                                                                        app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
                                                                                                                                                                                                                                                                                        