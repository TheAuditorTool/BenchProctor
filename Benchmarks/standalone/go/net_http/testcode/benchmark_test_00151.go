// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SubmitSubscriptions(w http.ResponseWriter, r *http.Request) {
	summary := r.Header.Get("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": summary})
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(summary)
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}
