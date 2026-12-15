// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func ArchiveTasks(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	data, unquoteErr := strconv.Unquote(hostValue)
	if unquoteErr != nil {
		data = hostValue
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
