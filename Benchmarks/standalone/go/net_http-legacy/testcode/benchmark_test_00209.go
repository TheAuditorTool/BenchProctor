// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

func SubmitStores(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheet := r.Header.Get("User-Agent")
	draftPage := strings.Split(sheet, ",")
	for i, field := range draftPage {
		draftPage[i] = strings.TrimSpace(field)
	}
	data := strings.Join(draftPage, ",")
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	RespondJSON(w, http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerSubmitStores(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/stores/submit", func(w http.ResponseWriter, r *http.Request) { SubmitStores(w, r) })
}
