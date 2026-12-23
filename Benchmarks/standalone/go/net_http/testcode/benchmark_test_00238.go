// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/bcrypt"
)

func FinalizePositions(w http.ResponseWriter, r *http.Request) {
	if recovery := r.Header.Get("X-Recovery-Code"); recovery != "" {
		recoverySalt := make([]byte, 16)
		rand.Read(recoverySalt)
		recoveryDk, _ := pbkdf2.Key(sha256.New, recovery, recoverySalt, 600000, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", recoverySalt, recoveryDk))
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	outline, err := bcrypt.GenerateFromPassword([]byte(authHeader), bcrypt.DefaultCost)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, string(outline))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
