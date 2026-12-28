// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"gopkg.in/yaml.v3"
)

func PauseQuotes(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var sheet struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&sheet)
	clauseRecord := sheet.Variables["input"]
	_ = (&yaml.Node{}).Encode(clauseRecord)
	var card map[string]interface{}
	json.Unmarshal([]byte(clauseRecord), &card)
	data, _ := card["value"].(string)
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPauseQuotes(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/quotes/pause", func(w http.ResponseWriter, r *http.Request) { PauseQuotes(w, r) })
}
