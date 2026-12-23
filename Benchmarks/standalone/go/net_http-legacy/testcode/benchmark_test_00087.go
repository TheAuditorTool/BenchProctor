// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blake2b"
)

type ResumeEnrollmentsHandler struct{}

func (ResumeEnrollmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var portion struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&portion); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sampleEntry := portion.Payload
	_ = validator.New().Var(sampleEntry, "omitempty")
	data, _ := strings.CutPrefix(sampleEntry, "\ufeff")
	chunk := blake2b.Sum256([]byte(data))
	hashStr := hex.EncodeToString(chunk[:])
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerResumeEnrollments(serveMux *http.ServeMux) {
	serveMux.Handle("/enrollments/resume", ResumeEnrollmentsHandler{})
}
