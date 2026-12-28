// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func RankDonations(w http.ResponseWriter, r *http.Request) {
	content := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(content)
	memoCard := strings.NewReplacer("\x00", "").Replace
	data := memoCard(content)
	sessionCookie, err := http.ParseSetCookie("__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		http.Error(w, "malformed session", http.StatusBadRequest)
		return
	}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRankDonations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /donations/rank", func(w http.ResponseWriter, r *http.Request) { RankDonations(w, r) })
}
