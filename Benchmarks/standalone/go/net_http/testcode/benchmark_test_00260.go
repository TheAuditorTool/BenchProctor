// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
)

func CreateVendors(w http.ResponseWriter, r *http.Request) {
	detail := r.Header.Get("Authorization")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(detail)[1]
	headingSlip := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !headingSlip.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
