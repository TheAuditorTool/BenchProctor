// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReviewTerms(w http.ResponseWriter, r *http.Request) {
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
	_ = validator.New().Var(rawBody, "omitempty")
	splitFields := strings.Split(rawBody, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewTerms(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/terms/review", func(w http.ResponseWriter, r *http.Request) { ReviewTerms(w, r) })
}
