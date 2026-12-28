// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"gopkg.in/yaml.v3"
)

func SummarizeReturns(w http.ResponseWriter, r *http.Request) {
	var sample struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&sample)
	columnItem := sample.Variables["input"]
	_ = (&yaml.Node{}).Encode(columnItem)
	view := r.URL.Query().Get("view")
	if view == "" {
		view = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-view", Value: view, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = columnItem
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
