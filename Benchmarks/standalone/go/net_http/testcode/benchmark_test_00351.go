// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"

	"gopkg.in/yaml.v3"
)

func ExtendPartners(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	log.Printf("User action: %s", pathValue)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendPartners(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /partners/extend/{id}", func(w http.ResponseWriter, r *http.Request) { ExtendPartners(w, r) })
}
