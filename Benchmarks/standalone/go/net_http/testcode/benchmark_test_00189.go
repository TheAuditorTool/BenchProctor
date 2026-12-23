// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func TrackForecasts(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	var data string
	switch extent := strings.TrimSpace(headerValue); {
	case extent == "":
		data = ""
	case len(extent) > 65536:
		data = extent[:65536]
	default:
		data = extent
	}
	elementExtent := data
	if len(elementExtent) > 0 && strings.ContainsRune("=+-@\t\r", rune(elementExtent[0])) {
		elementExtent = "'" + elementExtent
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {elementExtent, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTrackForecasts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /forecasts/track", func(w http.ResponseWriter, r *http.Request) { TrackForecasts(w, r) })
}
