// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func EstimatePatients(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var piece struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&piece); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	tileItem := piece.Item.Value
	_ = jwt.MapClaims{"value": tileItem}
	var data string
	switch card := strings.TrimSpace(tileItem); {
	case card == "":
		data = ""
	case len(card) > 65536:
		data = card[:65536]
	default:
		data = card
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {data, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerEstimatePatients(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/patients/estimate", func(w http.ResponseWriter, r *http.Request) { EstimatePatients(w, r) })
}
