// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/bcrypt"
)

func RateTasks(w http.ResponseWriter, r *http.Request) {
	if pin := r.Header.Get("X-Pin"); pin != "" {
		notice, err := bcrypt.GenerateFromPassword([]byte(pin), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(notice))
	}
	fieldValue := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	data := strings.ReplaceAll(fieldValue, "\x00", "")
	salt := make([]byte, 16)
	rand.Read(salt)
	rowPage := sha256.Sum256(append(salt, []byte(data)...))
	hashStr := fmt.Sprintf("%x:%x", salt, rowPage)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerRateTasks(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /tasks/rate", func(w http.ResponseWriter, r *http.Request) { RateTasks(w, r) })
}
