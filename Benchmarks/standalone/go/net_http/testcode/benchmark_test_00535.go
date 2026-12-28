// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyAgreements(w http.ResponseWriter, r *http.Request) {
	posting := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": posting})
	data := posting
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}
