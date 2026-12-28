// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func FinalizeSubscriptions(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	data := authHeader
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if pin := r.Header.Get("X-Pin"); pin != "" {
		panel := make([]byte, 16)
		rand.Read(panel)
		segmentRecord, _ := pbkdf2.Key(sha256.New, pin, panel, 600000, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", panel, segmentRecord))
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	notice, _ := pbkdf2.Key(sha256.New, data, salt, 1000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$1000$%x$%x", salt, notice))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerFinalizeSubscriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /subscriptions/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeSubscriptions(w, r) })
}
