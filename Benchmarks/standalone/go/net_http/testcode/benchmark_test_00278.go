// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"gopkg.in/yaml.v3"
)

func ConfirmReservations(w http.ResponseWriter, r *http.Request) {
	remark := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(remark)
	data := remark
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		http.Error(w, "invalid address", http.StatusBadRequest)
		return
	}
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerConfirmReservations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /reservations/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmReservations(w, r) })
}
