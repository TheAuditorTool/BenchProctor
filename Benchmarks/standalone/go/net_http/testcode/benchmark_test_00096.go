// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/bcrypt"
)

func TallyTrainings(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	data := acceptForm(submissionForm{payload: fieldValue, size: len(fieldValue)})
	if recovery := r.Header.Get("X-Recovery-Code"); recovery != "" {
		panel, err := bcrypt.GenerateFromPassword([]byte(recovery), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(panel))
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	pwDigest := sha256.New()
	pwDigest.Write(append(salt, data...))
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, pwDigest.Sum(nil)))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
