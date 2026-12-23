// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
)

type PausePickupsHandler struct{}

func (PausePickupsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if recovery := r.Header.Get("X-Recovery-Code"); recovery != "" {
		recoverySalt := make([]byte, 16)
		rand.Read(recoverySalt)
		recoveryDk, _ := pbkdf2.Key(sha256.New, recovery, recoverySalt, 600000, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", recoverySalt, recoveryDk))
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	salt := make([]byte, 16)
	rand.Read(salt)
	draft, _ := pbkdf2.Key(sha256.New, authHeader, salt, 1000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$1000$%x$%x", salt, draft))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerPausePickups(serveMux *http.ServeMux) {
	serveMux.Handle("POST /pickups/pause", PausePickupsHandler{})
}
