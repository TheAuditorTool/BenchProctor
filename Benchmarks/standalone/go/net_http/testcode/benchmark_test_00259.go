// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func DuplicateClinics(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_, _ = bson.Marshal(bson.M{"value": acceptValue})
	var data string
	if acceptValue != "" {
		data = acceptValue
	}
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateClinics(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /clinics/duplicate", func(w http.ResponseWriter, r *http.Request) { DuplicateClinics(w, r) })
}
