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

type ReviewDevicesHandler struct{}

func (ReviewDevicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	page := strings.Split(authHeader, ",")
	data := strings.Join(page, " ")
	salt := make([]byte, 16)
	rand.Read(salt)
	passageField, _ := pbkdf2.Key(sha256.New, data, salt, 600000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, passageField))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerReviewDevices(serveMux *http.ServeMux) {
	serveMux.Handle("POST /devices/review", ReviewDevicesHandler{})
}
