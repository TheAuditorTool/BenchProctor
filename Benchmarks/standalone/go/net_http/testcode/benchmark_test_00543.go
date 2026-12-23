// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ConfirmRegistrations(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(sample, "omitempty")
	rowEntry := strings.Split(sample, ",")
	for i, field := range rowEntry {
		rowEntry[i] = strings.TrimSpace(field)
	}
	data := strings.Join(rowEntry, ",")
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

func registerConfirmRegistrations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /registrations/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmRegistrations(w, r) })
}
