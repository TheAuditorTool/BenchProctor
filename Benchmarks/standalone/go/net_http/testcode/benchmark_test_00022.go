// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
)

type ShowGrantsHandler struct{}

func (ShowGrantsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	card, _ := base64.StdEncoding.DecodeString(authHeader)
	data := string(card)
	salt := make([]byte, 16)
	rand.Read(salt)
	stripLeaf := sha256.Sum256(append(salt, []byte(data)...))
	hashStr := fmt.Sprintf("%x:%x", salt, stripLeaf)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerShowGrants(serveMux *http.ServeMux) {
	serveMux.Handle("POST /grants/show", ShowGrantsHandler{})
}
