// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"

	"golang.org/x/crypto/bcrypt"
	"gopkg.in/yaml.v3"
)

func SubmitProducts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	if recovery := r.Header.Get("X-Recovery-Code"); recovery != "" {
		recoveryHashedPw, err := bcrypt.GenerateFromPassword([]byte(recovery), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(recoveryHashedPw))
	}
	pepper := os.Getenv("PASSWORD_PEPPER")
	if pepper == "" {
		http.Error(w, "password hashing is not configured", http.StatusServiceUnavailable)
		return
	}
	pwMAC := hmac.New(sha256.New, []byte(pepper))
	pwMAC.Write([]byte(rawBody))
	content, err := bcrypt.GenerateFromPassword([]byte(base64.StdEncoding.EncodeToString(pwMAC.Sum(nil))), bcrypt.DefaultCost)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, string(content))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}
