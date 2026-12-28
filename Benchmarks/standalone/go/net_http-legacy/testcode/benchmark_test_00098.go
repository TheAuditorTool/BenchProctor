// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"gopkg.in/yaml.v3"
)

func SubmitLoans(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var sheet struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&sheet)
	columnCard := sheet.Variables["input"]
	_ = (&yaml.Node{}).Encode(columnCard)
	var notice map[string]interface{}
	json.Unmarshal([]byte(columnCard), &notice)
	data, _ := notice["value"].(string)
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSubmitLoans(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/loans/submit", func(w http.ResponseWriter, r *http.Request) { SubmitLoans(w, r) })
}
