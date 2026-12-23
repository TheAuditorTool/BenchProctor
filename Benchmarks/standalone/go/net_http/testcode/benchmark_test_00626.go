// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type PauseShiftsHandler struct{}

func (PauseShiftsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(sample)
	data := strings.ReplaceAll(sample, "\x00", "")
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

func registerPauseShifts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /shifts/pause", PauseShiftsHandler{})
}
