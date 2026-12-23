// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"gopkg.in/yaml.v3"
)

func TrackFleets(w http.ResponseWriter, r *http.Request) {
	content := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(content)
	data := content
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerTrackFleets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /fleets/track", func(w http.ResponseWriter, r *http.Request) { TrackFleets(w, r) })
}
