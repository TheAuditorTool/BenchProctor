// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"
	"time"

	"github.com/microcosm-cc/bluemonday"
)

func ReservePayments(w http.ResponseWriter, r *http.Request) {
	panel := r.Header.Get("X-Announcement")
	if panel == "" {
		panel = "Welcome"
	}
	draftStrip := bluemonday.UGCPolicy().Sanitize(panel)
	redisClient.Set(context.Background(), "page:announcement", draftStrip, time.Hour)
	slot := r.Header.Get("Referer")
	data := strings.Join(strings.FieldsFunc(slot, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	clause := "<div>" + data + "</div>"
	w.Write([]byte(clause))
}

func registerReservePayments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /payments/reserve", func(w http.ResponseWriter, r *http.Request) { ReservePayments(w, r) })
}
