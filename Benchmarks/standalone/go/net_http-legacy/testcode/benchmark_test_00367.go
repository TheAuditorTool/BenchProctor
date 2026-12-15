// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type TransferPatientsHandler struct{}

func (TransferPatientsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	splitFields := strings.Split(cookieValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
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

func registerTransferPatients(serveMux *http.ServeMux) {
	serveMux.Handle("/patients/transfer", TransferPatientsHandler{})
}
