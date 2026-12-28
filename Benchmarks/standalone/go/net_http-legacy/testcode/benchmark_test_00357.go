// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func ApproveDrivers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph := r.Header.Get("Accept")
	slotLine := strings.NewReplacer("\x00", "").Replace
	data := slotLine(paragraph)
	http.SetCookie(w, &http.Cookie{Name: "__Secure-session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApproveDrivers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/drivers/approve", func(w http.ResponseWriter, r *http.Request) { ApproveDrivers(w, r) })
}
