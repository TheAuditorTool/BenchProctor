// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"io"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func EstimateShipments(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data, unquoteErr := strconv.Unquote(rawBody)
	if unquoteErr != nil {
		data = rawBody
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerEstimateShipments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /shipments/estimate", func(w http.ResponseWriter, r *http.Request) { EstimateShipments(w, r) })
}
