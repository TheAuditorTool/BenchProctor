// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type AssignPledgesHandler struct{}

func (AssignPledgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheet, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(sheet)
	var data string
	if sheet != "" {
		data = sheet
	}
	const maxRecipients = 50
	var recipientCount uint8
	for range strings.Split(data, ",") {
		recipientCount++
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint8{"queued": recipientCount})
}

func registerAssignPledges(serveMux *http.ServeMux) {
	serveMux.Handle("/pledges/assign", AssignPledgesHandler{})
}
