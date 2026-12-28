// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

type PlanLeasesHandler struct{}

func (PlanLeasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(tile, "omitempty")
	var headingExtent strings.Builder
	fmt.Fprintf(&headingExtent, "%s", tile)
	data := headingExtent.String()
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPlanLeases(serveMux *http.ServeMux) {
	serveMux.Handle("/leases/plan", PlanLeasesHandler{})
}
