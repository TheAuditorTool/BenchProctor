// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io/ioutil"
	"net/http"

	"golang.org/x/crypto/pbkdf2"
	"gopkg.in/yaml.v3"
)

func ActivateReceipts(w http.ResponseWriter, r *http.Request) {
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
	data := fmt.Sprintf("%.65536s", rawBody)
	if answer := r.Header.Get("X-Security-Answer"); answer != "" {
		answerSalt := make([]byte, 16)
		rand.Read(answerSalt)
		answerDk := pbkdf2.Key([]byte(answer), answerSalt, 600000, 32, sha256.New)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", answerSalt, answerDk))
	}
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	salt := make([]byte, 16)
	rand.Read(salt)
	elementPanel := pbkdf2.Key([]byte(hex.EncodeToString(pwDigest.Sum(nil))), salt, 600000, 32, sha256.New)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, elementPanel))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerActivateReceipts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/receipts/activate", func(w http.ResponseWriter, r *http.Request) { ActivateReceipts(w, r) })
}
