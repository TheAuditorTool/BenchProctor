// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func EstimateGrants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	chunk := r.Header.Values("X-Tag")
	var outlineRow string
	if len(chunk) > 0 {
		outlineRow = chunk[0]
	}
	_ = validator.New().Var(outlineRow, "omitempty")
	data := fmt.Sprintf("%.65536s", outlineRow)
	quote := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !quote.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
