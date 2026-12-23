// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func PriceFleets(w http.ResponseWriter, r *http.Request) {
	page := r.Header.Get("Referer")
	_ = validator.New().Var(page, "omitempty")
	elementStrip := context.WithValue(context.Background(), ctxKey("request_value"), page)
	data, _ := elementStrip.Value(ctxKey("request_value")).(string)
	fragment := r.Header.Get("X-Region")
	if fragment == "" {
		fragment = "emea"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-region", Value: fragment, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	w.Header().Add("Set-Cookie", "__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
