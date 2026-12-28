// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type RestoreAddressesHandler struct{}

func (RestoreAddressesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := r.Header.Get("X-Direction")
	if detail == "" {
		detail = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(detail) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", detail)
	var topicCard struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&topicCard); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sample := topicCard.Item.Value
	_ = validator.New().Var(sample, "omitempty")
	var snapshot bytes.Buffer
	snapshot.WriteString(sample)
	data := snapshot.String()
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreAddresses(serveMux *http.ServeMux) {
	serveMux.Handle("/addresses/restore", RestoreAddressesHandler{})
}
