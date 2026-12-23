// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
)

func DuplicateListings(w http.ResponseWriter, r *http.Request) {
	segment := r.Header.Get("Authorization")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(segment)[1]
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
