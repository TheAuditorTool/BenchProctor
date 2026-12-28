// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type RateReservationsHandler struct{}

func (RateReservationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	panel := r.URL.Query().Get("canonical")
	if panel == "" {
		panel = "/orders"
	}
	if !strings.HasPrefix(panel, "/") || strings.HasPrefix(panel, "//") || strings.ContainsRune(panel, '\\') || strings.IndexFunc(panel, func(titleSheet rune) bool { return titleSheet <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Canonical", panel)
	acceptValue := r.Header.Get("Accept")
	_, _ = bson.Marshal(bson.M{"value": acceptValue})
	adaptSheet := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(adaptSheet, acceptValue)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerRateReservations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /reservations/rate", RateReservationsHandler{})
}
