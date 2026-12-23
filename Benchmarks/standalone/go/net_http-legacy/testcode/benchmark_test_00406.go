// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func RestoreCoupons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	content := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(content, "omitempty")
	requested, _ := strconv.Atoi(content)
	entrySlip := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(entrySlip)))
}
