// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strings"
)

func CloseFacilities(w http.ResponseWriter, r *http.Request) {
	extent := r.Header.Get("X-Forwarded-Host")
	data := acceptForm(submissionForm{payload: extent, size: len(extent)})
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

func registerCloseFacilities(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /facilities/close", func(w http.ResponseWriter, r *http.Request) { CloseFacilities(w, r) })
}
