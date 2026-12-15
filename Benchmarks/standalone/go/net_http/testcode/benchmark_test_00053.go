// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func SettleReceipts(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_ = (&yaml.Node{}).Encode(originValue)
	data := strings.TrimFunc(originValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	RespondJSON(w, http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerSettleReceipts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /receipts/settle", func(w http.ResponseWriter, r *http.Request) { SettleReceipts(w, r) })
}
