// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ConfirmVehicles(w http.ResponseWriter, r *http.Request) {
	extent := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": extent})
	data, _ := strings.CutPrefix(extent, "\ufeff")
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

func registerConfirmVehicles(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vehicles/confirm/{id}", func(w http.ResponseWriter, r *http.Request) { ConfirmVehicles(w, r) })
}
