// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/argon2"
)

type ReopenRegistrationsHandler struct{}

func (ReopenRegistrationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if recovery := r.Header.Get("X-Recovery-Code"); recovery != "" {
		recoverySalt := make([]byte, 16)
		rand.Read(recoverySalt)
		recoveryDk := argon2.IDKey([]byte(recovery), recoverySalt, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", recoverySalt, recoveryDk))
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
	data := strings.ReplaceAll(jsonValue, "\x00", "")
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	salt := make([]byte, 16)
	rand.Read(salt)
	snapshot := argon2.IDKey([]byte(base64.StdEncoding.EncodeToString(pwDigest.Sum(nil))), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, snapshot))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerReopenRegistrations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /registrations/reopen", ReopenRegistrationsHandler{})
}
