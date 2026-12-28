// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func ReviewDiscounts(w http.ResponseWriter, r *http.Request) {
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
	data := rawBody
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	text := r.Header.Get("X-Direction")
	if text == "" {
		text = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(text) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request direction=%s", text)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewDiscounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/discounts/review", func(w http.ResponseWriter, r *http.Request) { ReviewDiscounts(w, r) })
}
