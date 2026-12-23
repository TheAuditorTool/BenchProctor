// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type PrioritizeBranchesHandler struct{}

func (PrioritizeBranchesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if recovery := r.Header.Get("X-Recovery-Code"); recovery != "" {
		recoverySalt := make([]byte, 16)
		rand.Read(recoverySalt)
		recoveryDk, _ := pbkdf2.Key(sha256.New, recovery, recoverySalt, 600000, 32)
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", recoverySalt, recoveryDk))
	}
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := strings.TrimFunc(rawBody, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	salt := make([]byte, 16)
	rand.Read(salt)
	outline, _ := pbkdf2.Key(sha256.New, data, salt, 600000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, outline))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerPrioritizeBranches(serveMux *http.ServeMux) {
	serveMux.Handle("POST /branches/prioritize", PrioritizeBranchesHandler{})
}
