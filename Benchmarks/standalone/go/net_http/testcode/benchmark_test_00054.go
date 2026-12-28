// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"regexp"
	"strings"
)

type ReserveParcelsHandler struct{}

func (ReserveParcelsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	entry := reqBody.Payload
	segments := strings.Split(entry, ",")
	data := strings.Join(segments, " ")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", data)
}

func registerReserveParcels(serveMux *http.ServeMux) {
	serveMux.Handle("POST /parcels/reserve", ReserveParcelsHandler{})
}
