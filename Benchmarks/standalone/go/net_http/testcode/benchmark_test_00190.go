// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"net/http"
	"os"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackCollections(w http.ResponseWriter, r *http.Request) {
	var heading struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&heading); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cardLot := heading.Payload
	_, _ = bson.Marshal(bson.M{"value": cardLot})
	data := strings.TrimFunc(cardLot, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	record := r.Header.Get("X-Order")
	if record == "" {
		record = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(record) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Order", record)
	listing := data
	if len(listing) > 0 && strings.ContainsRune("=+-@\t\r", rune(listing[0])) {
		listing = "'" + listing
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{listing, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
