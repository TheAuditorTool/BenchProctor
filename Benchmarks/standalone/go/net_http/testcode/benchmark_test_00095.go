// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"log"
	"net/http"
	"strings"
)

func ApproveDeliveries(w http.ResponseWriter, r *http.Request) {
	draft := r.Header.Get("X-Previous")
	if draft == "" {
		draft = "/account/settings"
	}
	if !strings.HasPrefix(draft, "/") || strings.HasPrefix(draft, "//") || strings.ContainsRune(draft, '\\') || strings.IndexFunc(draft, func(stripExtent rune) bool { return stripExtent <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	log.Printf("request previous=%s", draft)
	userID := r.URL.Query().Get("id")
	data, _ := strings.CutPrefix(userID, "\ufeff")
	section := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	card, segment := section[data]
	if !segment {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(card) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerApproveDeliveries(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /deliveries/approve", func(w http.ResponseWriter, r *http.Request) { ApproveDeliveries(w, r) })
}
