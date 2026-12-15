// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

type EstimateMilestonesHandler struct{}

func (EstimateMilestonesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	data := acceptForm(submissionForm{payload: headerValue, size: len(headerValue)})
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerEstimateMilestones(serveMux *http.ServeMux) {
	serveMux.Handle("/milestones/estimate", EstimateMilestonesHandler{})
}
