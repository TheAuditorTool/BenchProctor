// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func ReassignTrips(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(forwardedHost)
	data := draftBuf.String()
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func registerReassignTrips(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /trips/reassign", func(w http.ResponseWriter, r *http.Request) { ReassignTrips(w, r) })
}
