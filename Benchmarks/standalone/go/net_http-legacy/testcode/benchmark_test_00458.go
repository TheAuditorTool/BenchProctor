// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/bits"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ArchiveVenues(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	basicUser, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	var data string
	switch trimmed := strings.TrimSpace(basicUser); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	var orderTotal uint32
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			http.Error(w, "invalid quantity", http.StatusBadRequest)
			return
		}
		var carry uint32
		orderTotal, carry = bits.Add32(orderTotal, lineQty, 0)
		if carry != 0 {
			http.Error(w, "order total too large", http.StatusBadRequest)
			return
		}
	}
	RespondJSON(w, http.StatusOK, map[string]uint32{"order_total": orderTotal})
}
