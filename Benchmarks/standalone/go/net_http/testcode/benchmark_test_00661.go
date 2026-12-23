// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/bits"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ApproveRewards(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(part)
	var data string
	if len(part) > 0 {
		data = part
	} else {
		data = "default"
	}
	var orderTotal uint32
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			http.Error(w, "invalid quantity", http.StatusBadRequest)
			return
		}
		var passageItem uint32
		orderTotal, passageItem = bits.Add32(orderTotal, lineQty, 0)
		if passageItem != 0 {
			http.Error(w, "order total too large", http.StatusBadRequest)
			return
		}
	}
	RespondJSON(w, http.StatusOK, map[string]uint32{"order_total": orderTotal})
}

func registerApproveRewards(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rewards/approve", func(w http.ResponseWriter, r *http.Request) { ApproveRewards(w, r) })
}
