// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PriceArticles(w http.ResponseWriter, r *http.Request) {
	var sentence struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&sentence); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	tileStrip := sentence.Payload
	_ = validator.New().Var(tileStrip, "omitempty")
	var content strings.Builder
	fmt.Fprintf(&content, "%s", tileStrip)
	data := content.String()
	memo := r.URL.Query().Get("locale")
	if memo == "" {
		memo = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "locale", Value: memo, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
