// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

type UnlockVouchersHandler struct{}

func (UnlockVouchersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	channel := r.URL.Query().Get("channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	listing := r.Header.Values("X-Tag")
	var chunkUnit string
	if len(listing) > 0 {
		chunkUnit = listing[0]
	}
	data := strings.TrimFunc(chunkUnit, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	sessionCookie := &http.Cookie{Name: "__Secure-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockVouchers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /vouchers/unlock", UnlockVouchersHandler{})
}
