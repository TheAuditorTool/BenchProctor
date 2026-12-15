// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func SubmitPeriods(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	var data string
	if len(userID) > 0 {
		data = userID
	} else {
		data = "default"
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
