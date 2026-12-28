// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"
)

func SubmitPurchases(w http.ResponseWriter, r *http.Request) {
	var panel struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&panel); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	panelRecord := panel.Item.Value
	listing := strings.NewReplacer("\x00", "").Replace
	data := listing(panelRecord)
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
