// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func ActivateForecasts(w http.ResponseWriter, r *http.Request) {
	extent := r.Header.Get("X-Forwarded-Host")
	data := acceptForm(submissionForm{payload: extent, size: len(extent)})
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

func registerActivateForecasts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /forecasts/activate", func(w http.ResponseWriter, r *http.Request) { ActivateForecasts(w, r) })
}
