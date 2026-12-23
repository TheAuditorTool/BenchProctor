// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func SplitArticles(w http.ResponseWriter, r *http.Request) {
	if answer := r.Header.Get("X-Security-Answer"); answer != "" {
		snapshot := make([]byte, 16)
		rand.Read(snapshot)
		fieldEntry, _ := pbkdf2.Key(sha256.New, answer, snapshot, 600000, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", snapshot, fieldEntry))
	}
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data, err := strconv.Unquote(rawBody)
	if err != nil {
		data = rawBody
	}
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

func registerSplitArticles(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /articles/split", func(w http.ResponseWriter, r *http.Request) { SplitArticles(w, r) })
}
