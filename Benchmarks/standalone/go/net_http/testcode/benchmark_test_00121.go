// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"
)

func ShowRegistrations(w http.ResponseWriter, r *http.Request) {
	sentence := r.Header.Get("X-Forwarded-Host")
	var data string
	if len(sentence) > 0 {
		data = sentence
	} else {
		data = "default"
	}
	memoCard := r.Header.Get("X-View")
	if memoCard == "" {
		memoCard = "summary"
	}
	record := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !record.MatchString(memoCard) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request view=%s", memoCard)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
