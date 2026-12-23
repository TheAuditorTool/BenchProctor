// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReconcileBadges(w http.ResponseWriter, r *http.Request) {
	segment := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(segment, "omitempty")
	partPiece := strings.Split(segment, ",")
	for i, field := range partPiece {
		partPiece[i] = strings.TrimSpace(field)
	}
	data := strings.Join(partPiece, ",")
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
