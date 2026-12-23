// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func PauseTerms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var card struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&card); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	listingLot := card.Payload
	_ = jwt.MapClaims{"value": listingLot}
	data := strings.TrimFunc(listingLot, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPauseTerms(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/terms/pause", func(w http.ResponseWriter, r *http.Request) { PauseTerms(w, r) })
}
