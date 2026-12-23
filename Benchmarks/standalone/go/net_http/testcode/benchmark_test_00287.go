// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ShowPartners(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Get("Origin")
	_ = (&yaml.Node{}).Encode(part)
	var data string
	if len(part) > 0 {
		data = part
	} else {
		data = "default"
	}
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
