// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type PlanCartsHandler struct{}

func (PlanCartsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/carts/plan/")
	_ = validator.New().Var(pathValue, "omitempty")
	data := acceptForm(submissionForm{payload: pathValue, size: len(pathValue)})
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPlanCarts(serveMux *http.ServeMux) {
	serveMux.Handle("/carts/plan/", PlanCartsHandler{})
}
