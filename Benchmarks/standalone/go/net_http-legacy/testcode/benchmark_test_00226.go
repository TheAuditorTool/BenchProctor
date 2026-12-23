// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type PlanOrdersHandler struct{}

func (PlanOrdersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(tile, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(tile)[1]
	requested, _ := strconv.Atoi(data)
	fragmentItem := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(fragmentItem)))
}

func registerPlanOrders(serveMux *http.ServeMux) {
	serveMux.Handle("/orders/plan", PlanOrdersHandler{})
}
