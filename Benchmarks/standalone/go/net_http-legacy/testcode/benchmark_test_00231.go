// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"regexp"
	"time"
)

type ShowCustomersHandler struct{}

func (ShowCustomersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	data := graphqlVar
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	snapshot := r.Header.Get("X-Theme")
	if snapshot == "" {
		snapshot = "classic"
	}
	textExtent := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !textExtent.MatchString(snapshot) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", snapshot)
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowCustomers(serveMux *http.ServeMux) {
	serveMux.Handle("/customers/show", ShowCustomersHandler{})
}
