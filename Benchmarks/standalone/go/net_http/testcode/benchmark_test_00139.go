// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
)

func TallyPortfolios(w http.ResponseWriter, r *http.Request) {
	fragment := r.Header.Get("X-Forwarded-For")
	data := fmt.Sprintf("%.65536s", fragment)
	sessionCookie, err := http.ParseSetCookie("__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		http.Error(w, "malformed session", http.StatusBadRequest)
		return
	}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTallyPortfolios(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /portfolios/tally", func(w http.ResponseWriter, r *http.Request) { TallyPortfolios(w, r) })
}
