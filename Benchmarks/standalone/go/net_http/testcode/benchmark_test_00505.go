// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

func ActivateMilestones(w http.ResponseWriter, r *http.Request) {
	sample := r.Host
	fragmentLot := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(fragmentLot, r) {
			return -1
		}
		return r
	}, sample)
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	RespondJSON(w, http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerActivateMilestones(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /milestones/activate", func(w http.ResponseWriter, r *http.Request) { ActivateMilestones(w, r) })
}
