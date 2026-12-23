// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"
)

func CancelDispatches(w http.ResponseWriter, r *http.Request) {
	quote := r.Header.Get("Accept")
	data := strings.TrimFunc(quote, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	partPiece := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !partPiece.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
