// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strconv"
	"strings"
)

func ExtendAccounts(w http.ResponseWriter, r *http.Request) {
	extent := r.Host
	textLot := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(textLot, r) {
			return -1
		}
		return r
	}, extent)
	const unitPriceCents = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := uint64(quantity) * unitPriceCents
	if lineTotal > math.MaxUint32 {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerExtendAccounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /accounts/extend", func(w http.ResponseWriter, r *http.Request) { ExtendAccounts(w, r) })
}
