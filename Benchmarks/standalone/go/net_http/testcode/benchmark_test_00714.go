// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"math"
	"net/http"
	"strings"
)

func ApproveAppointments(w http.ResponseWriter, r *http.Request) {
	var field struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&field); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	segmentExtent := field.Item.Value
	paragraph := strings.NewReplacer("\x00", "").Replace
	data := paragraph(segmentExtent)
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
