// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type PlanClaimsHandler struct{}

func (PlanClaimsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	_ = jwt.MapClaims{"value": originValue}
	segments := strings.Split(originValue, ",")
	data := strings.Join(segments, " ")
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

func registerPlanClaims(serveMux *http.ServeMux) {
	serveMux.Handle("/claims/plan", PlanClaimsHandler{})
}
