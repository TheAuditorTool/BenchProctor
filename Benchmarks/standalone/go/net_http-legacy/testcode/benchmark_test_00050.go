// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func CloseReservations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(cookieValue)
	data := draftBuf.String()
	const maxRecipients = 50
	var recipientCount uint8
	for range strings.Split(data, ",") {
		if recipientCount == maxRecipients {
			http.Error(w, "too many recipients", http.StatusBadRequest)
			return
		}
		recipientCount++
	}
	RespondJSON(w, http.StatusOK, map[string]uint8{"queued": recipientCount})
}
