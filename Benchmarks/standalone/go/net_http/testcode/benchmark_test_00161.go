// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type RestoreReservationsHandler struct{}

func (RestoreReservationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(originValue)[1]
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if scanErr := row.Scan(&name); scanErr == nil {
		result = &name
	}
	if result == nil {
		http.Error(w, "not found", 404)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}

func registerRestoreReservations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /reservations/restore", RestoreReservationsHandler{})
}
