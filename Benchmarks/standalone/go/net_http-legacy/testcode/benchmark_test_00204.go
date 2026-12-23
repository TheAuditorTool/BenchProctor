// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ArchiveWarehouses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	data := userID
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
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
