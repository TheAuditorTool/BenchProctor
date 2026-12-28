// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func RescheduleDiscounts(w http.ResponseWriter, r *http.Request) {
	piece := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(piece, "omitempty")
	var columnBlock int
	if _, err := fmt.Sscanf(piece, "%d", &columnBlock); err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}
	remark := strconv.Itoa(columnBlock)
	rows, err := DB.Query("SELECT * FROM users WHERE id = $1", remark)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRescheduleDiscounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /discounts/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleDiscounts(w, r) })
}
