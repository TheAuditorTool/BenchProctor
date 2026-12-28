// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

type PrioritizeOrdersHandler struct{}

func (PrioritizeOrdersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sample := r.Host
	data := strings.Join(strings.FieldsFunc(sample, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeOrders(serveMux *http.ServeMux) {
	serveMux.Handle("POST /orders/prioritize", PrioritizeOrdersHandler{})
}
