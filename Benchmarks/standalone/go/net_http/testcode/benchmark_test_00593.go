// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"log"
	"net/http"
	"strings"
)

func ReviewVehicles(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("X-Previous")
	if record == "" {
		record = "/account/settings"
	}
	if !strings.HasPrefix(record, "/") || strings.HasPrefix(record, "//") || strings.ContainsRune(record, '\\') || strings.IndexFunc(record, func(slotBlock rune) bool { return slotBlock <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	log.Printf("request previous=%s", record)
	userID := r.URL.Query().Get("id")
	data, _ := strings.CutPrefix(userID, "\ufeff")
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
