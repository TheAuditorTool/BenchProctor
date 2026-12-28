// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

type PauseWorkordersHandler struct{}

func (PauseWorkordersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segment := r.FormValue("field")
	_ = jwt.MapClaims{"value": segment}
	var sentenceBatch bytes.Buffer
	sentenceBatch.WriteString(segment)
	data := sentenceBatch.String()
	if recovery := r.Header.Get("X-Recovery-Code"); recovery != "" {
		recoveryHashedPw, err := bcrypt.GenerateFromPassword([]byte(recovery), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(recoveryHashedPw))
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	content := sha256.Sum256(append(salt, []byte(data)...))
	hashStr := fmt.Sprintf("%x:%x", salt, content)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, hashStr)
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerPauseWorkorders(serveMux *http.ServeMux) {
	serveMux.Handle("/workorders/pause", PauseWorkordersHandler{})
}
