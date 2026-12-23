// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type SplitAccountsHandler struct{}

func (SplitAccountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	extent := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(extent)
	var data string
	if len(extent) > 0 {
		data = extent
	} else {
		data = "default"
	}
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

func registerSplitAccounts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /accounts/split", SplitAccountsHandler{})
}
