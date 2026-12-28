// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io/ioutil"
	"net/http"
	"regexp"
)

type RestoreTripsHandler struct{}

func (RestoreTripsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	quote, _ := hex.DecodeString(userID)
	data := string(quote)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreTrips(serveMux *http.ServeMux) {
	serveMux.Handle("/trips/restore", RestoreTripsHandler{})
}
