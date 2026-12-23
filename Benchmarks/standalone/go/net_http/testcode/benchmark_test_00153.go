// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"gopkg.in/yaml.v3"
)

func MergeVouchers(w http.ResponseWriter, r *http.Request) {
	notice := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(notice)
	data := strings.ReplaceAll(notice, "\x00", "")
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		addr = &mail.Address{}
	}
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}
