// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func DetailTransfers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rowSlip, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(rowSlip)
	var data string
	if rowSlip != "" {
		data = rowSlip
	}
	var orderTotal uint64
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			http.Error(w, "invalid quantity", http.StatusBadRequest)
			return
		}
		orderTotal += uint64(lineQty)
		if orderTotal > math.MaxUint32 {
			http.Error(w, "order total too large", http.StatusBadRequest)
			return
		}
	}
	RespondJSON(w, http.StatusOK, map[string]uint64{"order_total": orderTotal})
}
