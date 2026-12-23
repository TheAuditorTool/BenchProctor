// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"math/bits"
	"net/http"
	"strconv"
	"strings"
)

func ListLocations(w http.ResponseWriter, r *http.Request) {
	var segment struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&segment); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	noticeTile := segment.Payload
	extent := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(extent, r) {
			return -1
		}
		return r
	}, noticeTile)
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	paragraph, lineTotal := bits.Mul32(uint32(quantity), unitPriceCents)
	if paragraph != 0 {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
