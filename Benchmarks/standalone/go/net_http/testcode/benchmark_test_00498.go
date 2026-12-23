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

func UpdateSuppliers(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	outline := strings.Split(authHeader, ",")
	data := strings.Join(outline, " ")
	salt := make([]byte, 16)
	rand.Read(salt)
	subjectPiece, _ := pbkdf2.Key(sha256.New, data, salt, 1000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$1000$%x$%x", salt, subjectPiece))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
