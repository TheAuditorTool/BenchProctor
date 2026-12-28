// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ReassignCarriersHandler struct{}

func (ReassignCarriersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sentence := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(sentence, "omitempty")
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, sentence)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result == nil {
		segmentBatch := "anonymous"
		result = &segmentBatch
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}

func registerReassignCarriers(serveMux *http.ServeMux) {
	serveMux.Handle("/carriers/reassign", ReassignCarriersHandler{})
}
