// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"io/ioutil"
	"net/http"
	"strings"

	"golang.org/x/crypto/argon2"
	"golang.org/x/crypto/bcrypt"
	"gopkg.in/yaml.v3"
)

type PrioritizeRatingsHandler struct{}

func (PrioritizeRatingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if pin := r.Header.Get("X-Pin"); pin != "" {
		segment, err := bcrypt.GenerateFromPassword([]byte(pin), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(segment))
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	columnRow := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(columnRow, r) {
			return -1
		}
		return r
	}, rawBody)
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	salt := make([]byte, 16)
	rand.Read(salt)
	card := argon2.IDKey([]byte(base64.StdEncoding.EncodeToString(pwDigest.Sum(nil))), salt, 3, 64*1024, 4, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("argon2id$%x$%x", salt, card))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerPrioritizeRatings(serveMux *http.ServeMux) {
	serveMux.Handle("/ratings/prioritize", PrioritizeRatingsHandler{})
}
