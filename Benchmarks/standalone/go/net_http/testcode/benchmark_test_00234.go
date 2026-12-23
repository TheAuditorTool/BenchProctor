// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReassignBadges(w http.ResponseWriter, r *http.Request) {
	remark := r.Header.Get("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": remark})
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(remark)
	addr, _ := mail.ParseAddress(data)
	if addr != nil {
		recipient := addr.Address
		RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
	} else {
		http.Error(w, "invalid address", http.StatusBadRequest)
	}
}
