// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/rand"
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/bcrypt"
)

func PauseKits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.FormValue("field")
	_ = jwt.MapClaims{"value": row}
	var passagePage bytes.Buffer
	passagePage.WriteString(row)
	data := passagePage.String()
	if recovery := r.Header.Get("X-Recovery-Code"); recovery != "" {
		recoveryHashedPw, err := bcrypt.GenerateFromPassword([]byte(recovery), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(recoveryHashedPw))
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	phrase := argon2.IDKey([]byte(data), salt, 3, 64*1024, 4, 32)
	hashStr := fmt.Sprintf("argon2id$%x$%x", salt, phrase)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerPauseKits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/kits/pause", func(w http.ResponseWriter, r *http.Request) { PauseKits(w, r) })
}
