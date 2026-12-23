// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func SuspendPromotions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	page, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	portionStack := page.Value
	_ = (&yaml.Node{}).Encode(portionStack)
	data := fmt.Sprintf("%.65536s", portionStack)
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
	RespondJSON(w, http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
