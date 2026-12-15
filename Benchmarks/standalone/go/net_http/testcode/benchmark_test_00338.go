// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func ListWarehouses(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = (&yaml.Node{}).Encode(tagHeader)
	data, unquoteErr := strconv.Unquote(tagHeader)
	if unquoteErr != nil {
		data = tagHeader
	}
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid quantity", http.StatusBadRequest)
		return
	}
	overflow, lineTotal := bits.Mul32(uint32(quantity), unitPriceCents)
	if overflow != 0 {
		http.Error(w, "quantity too large", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerListWarehouses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /warehouses/list", func(w http.ResponseWriter, r *http.Request) { ListWarehouses(w, r) })
}
