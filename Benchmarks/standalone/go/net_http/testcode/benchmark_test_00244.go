// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/bcrypt"
)

func ListAddresses(w http.ResponseWriter, r *http.Request) {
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
	var noticeSlip strings.Builder
	fmt.Fprintf(&noticeSlip, "%s", authHeader)
	data := noticeSlip.String()
	salt := make([]byte, 16)
	rand.Read(salt)
	pwDigest := sha256.New()
	pwDigest.Write(append(salt, data...))
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, pwDigest.Sum(nil)))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
