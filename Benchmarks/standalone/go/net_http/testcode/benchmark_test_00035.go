// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func CancelProducts(w http.ResponseWriter, r *http.Request) {
	paragraph := r.Header.Get("Origin")
	_ = (&yaml.Node{}).Encode(paragraph)
	var data string
	if len(paragraph) > 0 {
		data = paragraph
	} else {
		data = "default"
	}
	const maxRecipients = 50
	var recipientCount uint64
	for range strings.Split(data, ",") {
		recipientCount++
		if recipientCount > math.MaxUint8 {
			http.Error(w, "too many recipients", http.StatusBadRequest)
			return
		}
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint64{"queued": recipientCount})
}
