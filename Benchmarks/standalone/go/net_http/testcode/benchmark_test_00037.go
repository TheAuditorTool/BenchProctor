// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/bcrypt"
)

type UpdateCategoriesHandler struct{}

func (UpdateCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if pin := r.Header.Get("X-Pin"); pin != "" {
		card, err := bcrypt.GenerateFromPassword([]byte(pin), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(card))
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	var tileColumn strings.Builder
	fmt.Fprintf(&tileColumn, "%s", authHeader)
	data := tileColumn.String()
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	salt := make([]byte, 16)
	rand.Read(salt)
	slot := argon2.IDKey([]byte(base64.StdEncoding.EncodeToString(pwDigest.Sum(nil))), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, slot))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerUpdateCategories(serveMux *http.ServeMux) {
	serveMux.Handle("POST /categories/update", UpdateCategoriesHandler{})
}
