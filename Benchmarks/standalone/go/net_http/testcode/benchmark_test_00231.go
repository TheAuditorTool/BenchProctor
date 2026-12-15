// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
)

func MergeCourses(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	data, unquoteErr := strconv.Unquote(acceptValue)
	if unquoteErr != nil {
		data = acceptValue
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
