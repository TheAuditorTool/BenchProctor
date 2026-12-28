// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func ApproveLeases(w http.ResponseWriter, r *http.Request) {
	memo := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(memo)
	textSlip := strings.NewReplacer("\x00", "").Replace
	data := textSlip(memo)
	sessionCookie, err := http.ParseSetCookie("session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	if err != nil {
		http.Error(w, "malformed session", http.StatusBadRequest)
		return
	}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
