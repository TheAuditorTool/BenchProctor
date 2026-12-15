// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"gopkg.in/yaml.v3"
)

func PrioritizeLots(w http.ResponseWriter, r *http.Request) {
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
	var parsed map[string]interface{}
	json.Unmarshal([]byte(graphqlVar), &parsed)
	data, _ := parsed["value"].(string)
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeLots(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/lots/prioritize", func(w http.ResponseWriter, r *http.Request) { PrioritizeLots(w, r) })
}
