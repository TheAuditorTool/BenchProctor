// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func ConfirmCredits(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	data, _ := strings.CutPrefix(forwardedHost, "\ufeff")
	const maxRecipients = 50
	var recipientCount uint8
	for range strings.Split(data, ",") {
		recipientCount++
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint8{"queued": recipientCount})
}
