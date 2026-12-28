// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func DuplicateTrips(w http.ResponseWriter, r *http.Request) {
	note := r.FormValue("field")
	_, _ = bson.Marshal(bson.M{"value": note})
	var fields []string
	for _, field := range strings.Split(note, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateTrips(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /trips/duplicate", func(w http.ResponseWriter, r *http.Request) { DuplicateTrips(w, r) })
}
