// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
)

func LockRefunds(w http.ResponseWriter, r *http.Request) {
	var part struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&part); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	postingPiece := part.Payload
	paragraph := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(paragraph, r) {
			return -1
		}
		return r
	}, postingPiece)
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	RespondJSON(w, http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerLockRefunds(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /refunds/lock", func(w http.ResponseWriter, r *http.Request) { LockRefunds(w, r) })
}
