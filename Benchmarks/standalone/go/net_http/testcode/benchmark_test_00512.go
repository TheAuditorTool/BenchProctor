// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TallyPartners(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	var data string
	if forwardedHost != "" {
		data = forwardedHost
	}
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
