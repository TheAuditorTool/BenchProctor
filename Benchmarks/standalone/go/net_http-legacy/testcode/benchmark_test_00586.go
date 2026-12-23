// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/bcrypt"
)

func SubmitTeams(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	data := authHeader
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	quote, err := bcrypt.GenerateFromPassword([]byte(base64.StdEncoding.EncodeToString(pwDigest.Sum(nil))), bcrypt.DefaultCost)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, string(quote))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
