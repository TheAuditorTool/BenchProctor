// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SettleRewards(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	region := r.URL.Query().Get("region")
	if region == "" {
		region = "emea"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-region", Value: region, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_ = validator.New().Var(jsonValue, "omitempty")
	data := strings.TrimFunc(jsonValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettleRewards(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/rewards/settle", func(w http.ResponseWriter, r *http.Request) { SettleRewards(w, r) })
}
