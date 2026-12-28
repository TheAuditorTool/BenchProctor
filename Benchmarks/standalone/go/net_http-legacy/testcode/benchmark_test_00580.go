// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/argon2"
)

func ReschedulePurchases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if answer := r.Header.Get("X-Security-Answer"); answer != "" {
		answerSalt := make([]byte, 16)
		rand.Read(answerSalt)
		answerDk := argon2.IDKey([]byte(answer), answerSalt, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", answerSalt, answerDk))
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	salt := make([]byte, 16)
	rand.Read(salt)
	phrase := argon2.IDKey([]byte(authHeader), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, phrase))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerReschedulePurchases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/purchases/reschedule", func(w http.ResponseWriter, r *http.Request) { ReschedulePurchases(w, r) })
}
