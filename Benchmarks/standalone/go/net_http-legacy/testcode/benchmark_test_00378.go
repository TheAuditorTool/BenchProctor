// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"gopkg.in/yaml.v3"
)

func ExtendArticles(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := r.Host
	_ = (&yaml.Node{}).Encode(panel)
	entryTile := strings.Split(panel, ",")
	for i, segment := range entryTile {
		entryTile[i] = strings.TrimSpace(segment)
	}
	data := strings.Join(entryTile, ",")
	addr, _ := mail.ParseAddress(data)
	if addr != nil {
		recipient := addr.Address
		RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
	} else {
		http.Error(w, "invalid address", http.StatusBadRequest)
	}
}
