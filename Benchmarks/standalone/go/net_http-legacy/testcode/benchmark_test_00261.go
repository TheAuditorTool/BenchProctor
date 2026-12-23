// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func HoldPortfolios(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = (&yaml.Node{}).Encode(graphqlVar)
	data := strings.ReplaceAll(graphqlVar, "\x00", "")
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldPortfolios(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/portfolios/hold", func(w http.ResponseWriter, r *http.Request) { HoldPortfolios(w, r) })
}
