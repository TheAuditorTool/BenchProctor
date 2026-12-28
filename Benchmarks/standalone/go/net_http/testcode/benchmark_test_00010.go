// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"
)

func RescheduleStores(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("X-Forwarded-Host")
	var data string
	if len(caption) > 0 {
		data = caption
	} else {
		data = "default"
	}
	textTile := r.Header.Get("X-View")
	if textTile == "" {
		textTile = "summary"
	}
	memo := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !memo.MatchString(textTile) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request view=%s", textTile)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRescheduleStores(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /stores/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleStores(w, r) })
}
