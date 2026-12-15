// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strconv"
)

type UpdateDeliveriesHandler struct{}

func (UpdateDeliveriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	basicUser, _, _ := r.BasicAuth()
	data, unquoteErr := strconv.Unquote(basicUser)
	if unquoteErr != nil {
		data = basicUser
	}
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUpdateDeliveries(serveMux *http.ServeMux) {
	serveMux.Handle("/deliveries/update", UpdateDeliveriesHandler{})
}
