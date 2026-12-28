// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"gopkg.in/yaml.v3"
)

func HoldSegments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := strings.TrimPrefix(r.URL.Path, "/segments/hold/")
	_ = (&yaml.Node{}).Encode(panel)
	blockPage := strings.Split(panel, ",")
	data := strings.Join(blockPage, " ")
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerHoldSegments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/segments/hold/", func(w http.ResponseWriter, r *http.Request) { HoldSegments(w, r) })
}
