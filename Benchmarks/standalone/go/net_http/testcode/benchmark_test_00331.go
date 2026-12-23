// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/bcrypt"
)

func ReserveRatings(w http.ResponseWriter, r *http.Request) {
	if answer := r.Header.Get("X-Security-Answer"); answer != "" {
		panel, err := bcrypt.GenerateFromPassword([]byte(answer), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(panel))
	}
	fieldValue := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	data := fieldValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	postingStack := argon2.IDKey([]byte(data), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, postingStack))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerReserveRatings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /ratings/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveRatings(w, r) })
}
