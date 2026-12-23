// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/pbkdf2"
)

func ReviewTimesheets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(authHeader)[1]
	salt := make([]byte, 16)
	rand.Read(salt)
	block := pbkdf2.Key([]byte(data), salt, 600000, 32, sha256.New)
	hashStr := fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, block)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerReviewTimesheets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/timesheets/review", func(w http.ResponseWriter, r *http.Request) { ReviewTimesheets(w, r) })
}
