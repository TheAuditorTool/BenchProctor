// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func UnlockCategories(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	multipartValue := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(multipartValue)
	var orderTotal int32
	for _, field := range strings.Split(data, ",") {
		var lineQty int32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			http.Error(w, "invalid quantity", http.StatusBadRequest)
			return
		}
		if lineQty < 0 {
			http.Error(w, "quantity out of range", http.StatusBadRequest)
			return
		}
		orderTotal += lineQty
	}
	RespondJSON(w, http.StatusOK, map[string]int32{"order_total": orderTotal})
}
