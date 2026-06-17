const express = require("express")
const app = express()

const mysql = require("mysql2")
const myConnection = require("express-myconnection")

// lire les données du formulaire
app.use(express.urlencoded({ extended: true }))

// base de données
const objetBdd = {
    host: "localhost",
    user: "root",
    password: "",
    database: "musique",
    port: 3306
}

// connexion mysql
app.use(myConnection(mysql, objetBdd, "pool"))

// ejs
app.set("view engine", "ejs")
app.set("views", "frontend")

// AFFICHER
app.get("/", (req, res) => {
    req.getConnection((erreur, connection) => {
        if (erreur) {
            console.log(erreur)
        } else {
            connection.query("SELECT * FROM artiste", [], (erreur, resultat) => {
                if (erreur) {
                    console.log(erreur)
                } else {
                    res.render("index", { resultat })
                }
            })
        }
    })
})

// AJOUTER
app.post("/enregistrement", (req, res) => {
    let donnee = req.body

    let nom = donnee.nom
    let prenom = donnee.prenom
    let age = donnee.age

    req.getConnection((erreur, connection) => {
        if (erreur) {
            console.log(erreur)
        } else {
            connection.query(
                "INSERT INTO artiste(nom,prenom,age) VALUES (?,?,?)",
                [nom, prenom, age],
                (erreur) => {
                    if (erreur) {
                        console.log(erreur)
                    } else {
                        res.redirect("/")
                    }
                }
            )
        }
    })
})

// SUPPRIMER (CORRIGÉ AVEC idArtiste)
app.get("/supprimer/:id", (req, res) => {
    let idArtiste = req.params.id

    req.getConnection((erreur, connection) => {
        if (erreur) {
            console.log(erreur)
        } else {
            connection.query(
                "DELETE FROM artiste WHERE idArtiste=?",
                [idArtiste],
                (erreur) => {
                    if (erreur) {
                        console.log(erreur)
                    } else {
                        res.redirect("/")
                    }
                }
            )
        }
    })
})

app.get("/modifier/:id", (req, res) => {
    let id = req.params.id

    req.getConnection((err, connection) => {
        if (err) {
            console.log(err)
        } else {
            connection.query(
                "SELECT * FROM artiste WHERE idArtiste=?",
                [id],
                (err, resultat) => {
                    if (err) {
                        console.log(err)
                    } else {
                        res.render("edit", { artiste: resultat[0] })
                    }
                }
            )
        }
    })
})

app.post("/modifier/:id", (req, res) => {
    let id = req.params.id
    let { nom, prenom, age } = req.body

    req.getConnection((err, connection) => {
        if (err) {
            console.log(err)
        } else {
            connection.query(
                "UPDATE artiste SET nom=?, prenom=?, age=? WHERE idArtiste=?",
                [nom, prenom, age, id],
                (err) => {
                    if (err) {
                        console.log(err)
                    } else {
                        res.redirect("/")
                    }
                }
            )
        }
    })
})
// SERVEUR
app.listen(3001, () => {
    console.log("Serveur OK http://localhost:3001")
})