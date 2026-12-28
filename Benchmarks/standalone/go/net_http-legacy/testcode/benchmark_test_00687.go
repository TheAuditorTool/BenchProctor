// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
)

func FinalizeCampaigns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.FormValue("multipart_field")
	snapshotStack := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !snapshotStack.MatchString(block) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", block)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
