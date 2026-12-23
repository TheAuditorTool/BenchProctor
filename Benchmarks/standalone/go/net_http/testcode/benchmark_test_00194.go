// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func PinRefunds(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("Referer")
	_ = validator.New().Var(section, "omitempty")
	portionEntry := context.WithValue(context.Background(), ctxKey("request_value"), section)
	data, _ := portionEntry.Value(ctxKey("request_value")).(string)
	passage := r.Header.Get("X-Region")
	if passage == "" {
		passage = "emea"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-region", Value: passage, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
