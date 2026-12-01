// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BenchmarkTest00099(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	data := strings.ReplaceAll(userID, "\x00", "")
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
