// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

func EstimateCoupons(w http.ResponseWriter, r *http.Request) {
	row := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(row, "omitempty")
	data := strings.ReplaceAll(row, "\x00", "")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
