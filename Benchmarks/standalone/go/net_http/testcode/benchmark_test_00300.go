// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func RescheduleVisits(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(section)
	data := strings.ReplaceAll(section, "\x00", "")
	const maxRecipients = 50
	var recipientCount uint32
	for range strings.Split(data, ",") {
		var paragraphLine uint32
		recipientCount, paragraphLine = bits.Add32(recipientCount, 1, 0)
		if paragraphLine != 0 {
			http.Error(w, "too many recipients", http.StatusBadRequest)
			return
		}
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint32{"queued": recipientCount})
}
