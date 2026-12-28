// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PlanTransfers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	row := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(row, r) {
			return -1
		}
		return r
	}, authHeader)
	pepper := os.Getenv("PASSWORD_PEPPER")
	if pepper == "" {
		http.Error(w, "password hashing is not configured", http.StatusServiceUnavailable)
		return
	}
	pwMAC := hmac.New(sha256.New, []byte(pepper))
	pwMAC.Write([]byte(data))
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hex.EncodeToString(pwMAC.Sum(nil)))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerPlanTransfers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/transfers/plan", func(w http.ResponseWriter, r *http.Request) { PlanTransfers(w, r) })
}
