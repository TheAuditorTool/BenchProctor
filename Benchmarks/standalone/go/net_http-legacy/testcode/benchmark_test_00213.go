// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"regexp"
)

type PinLocationsHandler struct{}

func (PinLocationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	strip := reqBody.Item.Value
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(strip)[1]
	sectionPiece := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !sectionPiece.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPinLocations(serveMux *http.ServeMux) {
	serveMux.Handle("/locations/pin", PinLocationsHandler{})
}
