// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strconv"

	"gopkg.in/yaml.v3"
)

func SplitChannels(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	data, unquoteErr := strconv.Unquote(userID)
	if unquoteErr != nil {
		data = userID
	}
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		addr = &mail.Address{}
	}
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerSplitChannels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /channels/split", func(w http.ResponseWriter, r *http.Request) { SplitChannels(w, r) })
}
