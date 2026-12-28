// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func LockDispatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	region := r.Header.Get("X-Region")
	if region == "" {
		region = "emea"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-region", Value: region, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	tile := r.Header.Get("Origin")
	_ = validator.New().Var(tile, "omitempty")
	data := fmt.Sprintf("%.65536s", tile)
	w.Header().Add("Set-Cookie", "__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
