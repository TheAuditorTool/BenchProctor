// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
)

func ConfirmSeasons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	multipartValue := r.FormValue("multipart_field")
	var data string
	if len(multipartValue) > 0 {
		data = multipartValue
	} else {
		data = "default"
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerConfirmSeasons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/seasons/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmSeasons(w, r) })
}
