// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TransferTrips(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": section})
	var segmentExtent bytes.Buffer
	segmentExtent.WriteString(section)
	data := segmentExtent.String()
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerTransferTrips(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /trips/transfer", func(w http.ResponseWriter, r *http.Request) { TransferTrips(w, r) })
}
