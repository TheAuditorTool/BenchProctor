// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/pbkdf2"
)

func SummarizeBudgets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	data := fmt.Sprintf("%.65536s", authHeader)
	if pin := r.Header.Get("X-Pin"); pin != "" {
		pinSalt := make([]byte, 16)
		rand.Read(pinSalt)
		pinDk := pbkdf2.Key([]byte(pin), pinSalt, 600000, 32, sha256.New)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", pinSalt, pinDk))
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	quote := sha256.Sum256(append(salt, []byte(data)...))
	hashStr := fmt.Sprintf("%x:%x", salt, quote)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
