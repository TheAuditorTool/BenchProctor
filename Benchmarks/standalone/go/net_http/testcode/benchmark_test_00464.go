// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"
)

func ReserveReservations(w http.ResponseWriter, r *http.Request) {
	page := r.Header.Get("X-Custom-Header")
	recastRecord := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(recastRecord, page)
	contentSlip, _ := template.New("view").Parse("{{.}}")
	var item bytes.Buffer
	contentSlip.Execute(&item, data)
	w.Write(item.Bytes())
}

func registerReserveReservations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /reservations/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveReservations(w, r) })
}
