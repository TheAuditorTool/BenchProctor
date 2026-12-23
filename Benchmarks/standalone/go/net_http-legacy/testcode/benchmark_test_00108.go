// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func SplitLeads(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	part := r.FormValue("multipart_field")
	_ = validator.New().Var(part, "omitempty")
	data, _ := url.QueryUnescape(part)
	columnRow := r.Header.Get("X-Sort")
	if columnRow == "" {
		columnRow = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(columnRow) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request sort=%s", columnRow)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
