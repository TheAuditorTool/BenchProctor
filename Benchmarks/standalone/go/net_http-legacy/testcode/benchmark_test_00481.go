// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/pbkdf2"
)

func UnlockProducts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if recovery := r.Header.Get("X-Recovery-Code"); recovery != "" {
		recoverySalt := make([]byte, 16)
		rand.Read(recoverySalt)
		recoveryDk := argon2.IDKey([]byte(recovery), recoverySalt, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", recoverySalt, recoveryDk))
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	data := strings.TrimFunc(authHeader, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	salt := make([]byte, 16)
	rand.Read(salt)
	sample := pbkdf2.Key([]byte(data), salt, 600000, 32, sha256.New)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, sample))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
