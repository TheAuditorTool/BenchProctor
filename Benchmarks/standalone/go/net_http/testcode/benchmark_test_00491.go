// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/argon2"
)

func UpdatePrescriptions(w http.ResponseWriter, r *http.Request) {
	if answer := r.Header.Get("X-Security-Answer"); answer != "" {
		part := make([]byte, 16)
		rand.Read(part)
		sentenceRecord := argon2.IDKey([]byte(answer), part, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", part, sentenceRecord))
	}
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	data, _ := strings.CutPrefix(jsonValue, "\ufeff")
	salt := make([]byte, 16)
	rand.Read(salt)
	snapshot := sha256.Sum256(append(salt, []byte(data)...))
	hashStr := fmt.Sprintf("%x:%x", salt, snapshot)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerUpdatePrescriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /prescriptions/update", func(w http.ResponseWriter, r *http.Request) { UpdatePrescriptions(w, r) })
}
