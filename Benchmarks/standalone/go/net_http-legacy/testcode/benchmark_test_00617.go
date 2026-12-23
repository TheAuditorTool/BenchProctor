// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"

	"gopkg.in/yaml.v3"
)

type ConfirmTrainingsHandler struct{}

func (ConfirmTrainingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheet := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(sheet)
	data := sheet
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerConfirmTrainings(serveMux *http.ServeMux) {
	serveMux.Handle("/trainings/confirm", ConfirmTrainingsHandler{})
}
