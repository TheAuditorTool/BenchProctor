// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io/ioutil"
	"net/http"
	"strings"

	"golang.org/x/crypto/bcrypt"
	"gopkg.in/yaml.v3"
)

func CloseBranches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if pin := r.Header.Get("X-Pin"); pin != "" {
		row, err := bcrypt.GenerateFromPassword([]byte(pin), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(row))
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	pageRecord := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(pageRecord, r) {
			return -1
		}
		return r
	}, rawBody)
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

func registerCloseBranches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/branches/close", func(w http.ResponseWriter, r *http.Request) { CloseBranches(w, r) })
}
