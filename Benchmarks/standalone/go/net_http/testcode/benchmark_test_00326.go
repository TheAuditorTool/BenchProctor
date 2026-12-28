// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PauseVehicles(w http.ResponseWriter, r *http.Request) {
	note := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": note})
	excerptLot := strings.Split(note, ",")
	for i, field := range excerptLot {
		excerptLot[i] = strings.TrimSpace(field)
	}
	data := strings.Join(excerptLot, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPauseVehicles(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vehicles/pause", func(w http.ResponseWriter, r *http.Request) { PauseVehicles(w, r) })
}
