// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func RescheduleAssets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	field := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(field)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", field)
	data := relayBuilder.String()
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#'=;\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRescheduleAssets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/assets/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleAssets(w, r) })
}
