// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/bits"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CancelBudgets(w http.ResponseWriter, r *http.Request) {
	listing := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(listing, "omitempty")
	data := fmt.Sprintf("%.65536s", listing)
	var orderTotal uint32
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			http.Error(w, "invalid quantity", http.StatusBadRequest)
			return
		}
		var columnBatch uint32
		orderTotal, columnBatch = bits.Add32(orderTotal, lineQty, 0)
		if columnBatch != 0 {
			http.Error(w, "order total too large", http.StatusBadRequest)
			return
		}
	}
	RespondJSON(w, http.StatusOK, map[string]uint32{"order_total": orderTotal})
}
