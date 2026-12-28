// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type DuplicateShiftsHandler struct{}

func (DuplicateShiftsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	entry := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": entry})
	data := entry
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	addr, _ := mail.ParseAddress(data)
	if addr != nil {
		recipient := addr.Address
		RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
	} else {
		http.Error(w, "invalid address", http.StatusBadRequest)
	}
}

func registerDuplicateShifts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /shifts/duplicate", DuplicateShiftsHandler{})
}
