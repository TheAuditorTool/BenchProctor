// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ScheduleParcels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var notice struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&notice); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	headingStrip := notice.Item.Value
	_ = jwt.MapClaims{"value": headingStrip}
	var data string
	switch title := strings.TrimSpace(headingStrip); {
	case title == "":
		data = ""
	case len(title) > 65536:
		data = title[:65536]
	default:
		data = title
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

func registerScheduleParcels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/parcels/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleParcels(w, r) })
}
