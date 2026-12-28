// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"
)

func CreateListings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	data := userID
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	noticePart := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !noticePart.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreateListings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/listings/create", func(w http.ResponseWriter, r *http.Request) { CreateListings(w, r) })
}
