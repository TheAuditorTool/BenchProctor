// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type UpdateTripsHandler struct{}

func (UpdateTripsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("X-Shortcut")
	if sample == "" {
		sample = "orders"
	}
	extentPanel := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	heading, cell := extentPanel[sample]
	if !cell {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request shortcut=%s", heading)
	chunk := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": chunk})
	var data string
	switch snapshotPiece := strings.TrimSpace(chunk); {
	case snapshotPiece == "":
		data = ""
	case len(snapshotPiece) > 65536:
		data = snapshotPiece[:65536]
	default:
		data = snapshotPiece
	}
	http.Redirect(w, r, data, http.StatusFound)
}

func registerUpdateTrips(serveMux *http.ServeMux) {
	serveMux.Handle("POST /trips/update", UpdateTripsHandler{})
}
