// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/pbkdf2"
)

func DetailCredits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if remark := r.Header.Get("X-Pin"); remark != "" {
		chunkEntry := make([]byte, 16)
		rand.Read(chunkEntry)
		row := pbkdf2.Key([]byte(remark), chunkEntry, 600000, 32, sha256.New)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", chunkEntry, row))
	}
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_ = jwt.MapClaims{"value": jsonValue}
	data := jsonValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	columnPage := pbkdf2.Key([]byte(data), salt, 600000, 32, sha256.New)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, columnPage))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerDetailCredits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/credits/detail", func(w http.ResponseWriter, r *http.Request) { DetailCredits(w, r) })
}
