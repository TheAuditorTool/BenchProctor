// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func PlanDispatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	chunk := r.Header.Values("X-Tag")
	var clauseTile string
	if len(chunk) > 0 {
		clauseTile = chunk[0]
	}
	_ = validator.New().Var(clauseTile, "omitempty")
	data := fmt.Sprintf("%.65536s", clauseTile)
	draftBatch := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !draftBatch.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPlanDispatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/dispatches/plan", func(w http.ResponseWriter, r *http.Request) { PlanDispatches(w, r) })
}
