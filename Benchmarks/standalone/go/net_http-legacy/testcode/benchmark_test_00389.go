// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"gopkg.in/yaml.v3"
)

type UpdateFulfillmentsHandler struct{}

func (UpdateFulfillmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	locale := r.Header.Get("X-Locale")
	if locale == "" {
		locale = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = (&yaml.Node{}).Encode(graphqlVar)
	data := graphqlVar
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUpdateFulfillments(serveMux *http.ServeMux) {
	serveMux.Handle("/fulfillments/update", UpdateFulfillmentsHandler{})
}
