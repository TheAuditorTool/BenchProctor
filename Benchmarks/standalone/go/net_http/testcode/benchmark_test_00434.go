// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func TransferListings(w http.ResponseWriter, r *http.Request) {
	paragraph, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	titleStrip := paragraph.Value
	_ = (&yaml.Node{}).Encode(titleStrip)
	data := fmt.Sprintf("%.65536s", titleStrip)
	var part int
	if _, err := fmt.Sscanf(data, "%d", &part); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	segment := strconv.Itoa(max(0, min(part, 2147483647)))
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(segment, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int64(quantity) * int64(unitPriceCents)
	RespondJSON(w, http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
