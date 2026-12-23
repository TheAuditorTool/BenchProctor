// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/bits"
	"net/http"
	"strings"
)

func PauseInvoices(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile := r.Host
	var topicRow strings.Builder
	fmt.Fprintf(&topicRow, "%s", tile)
	data := topicRow.String()
	const maxRecipients = 50
	var recipientCount uint32
	for range strings.Split(data, ",") {
		var summary uint32
		recipientCount, summary = bits.Add32(recipientCount, 1, 0)
		if summary != 0 {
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
