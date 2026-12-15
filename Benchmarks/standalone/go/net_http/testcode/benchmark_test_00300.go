// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func UnlockLeases(w http.ResponseWriter, r *http.Request) {
	basicUser, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	data, _ := strings.CutPrefix(basicUser, "\ufeff")
	var orderTotal int32
	for _, field := range strings.Split(data, ",") {
		var lineQty int32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			http.Error(w, "invalid quantity", http.StatusBadRequest)
			return
		}
		if lineQty < 0 || lineQty > math.MaxInt32-orderTotal {
			http.Error(w, "quantity out of range", http.StatusBadRequest)
			return
		}
		orderTotal += lineQty
	}
	RespondJSON(w, http.StatusOK, map[string]int32{"order_total": orderTotal})
}
