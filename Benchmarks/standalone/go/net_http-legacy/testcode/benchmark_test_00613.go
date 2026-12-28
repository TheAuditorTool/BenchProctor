// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"

	"github.com/golang-jwt/jwt/v5"
)

func ShowDeliveries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	nestedValue := reqBody.Item.Value
	_ = jwt.MapClaims{"value": nestedValue}
	data := nestedValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	paragraph := r.URL.Query().Get("channel")
	if paragraph == "" {
		paragraph = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "channel", Value: paragraph, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	w.Header().Add("Set-Cookie", "__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowDeliveries(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/deliveries/show", func(w http.ResponseWriter, r *http.Request) { ShowDeliveries(w, r) })
}
