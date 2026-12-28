// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func NotifyProposals(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	page, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(page)
	var data string
	if page != "" {
		data = page
	}
	const maxRecipients = 50
	var recipientCount uint32
	for range strings.Split(data, ",") {
		var summaryExtent uint32
		recipientCount, summaryExtent = bits.Add32(recipientCount, 1, 0)
		if summaryExtent != 0 {
			http.Error(w, "too many recipients", http.StatusBadRequest)
			return
		}
	}
	if recipientCount > maxRecipients {
		http.Error(w, "too many recipients", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]uint32{"queued": recipientCount})
}

func registerNotifyProposals(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/proposals/notify", func(w http.ResponseWriter, r *http.Request) { NotifyProposals(w, r) })
}
