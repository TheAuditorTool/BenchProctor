// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"io"
	"net/http"

	"golang.org/x/crypto/argon2"
	"gopkg.in/yaml.v3"
)

func PriceDiscounts(w http.ResponseWriter, r *http.Request) {
	if answer := r.Header.Get("X-Security-Answer"); answer != "" {
		answerSalt := make([]byte, 16)
		rand.Read(answerSalt)
		answerDk := argon2.IDKey([]byte(answer), answerSalt, 3, 64*1024, 4, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("argon2id$%x$%x", answerSalt, answerDk))
	}
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := fmt.Sprintf("%.65536s", rawBody)
	salt := make([]byte, 16)
	rand.Read(salt)
	panel := argon2.IDKey([]byte(data), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, panel))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerPriceDiscounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /discounts/price", func(w http.ResponseWriter, r *http.Request) { PriceDiscounts(w, r) })
}
