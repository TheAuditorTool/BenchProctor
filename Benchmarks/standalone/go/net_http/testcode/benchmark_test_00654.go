// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"io"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ConfirmVouchers(w http.ResponseWriter, r *http.Request) {
	phrase := r.Header.Get("X-Theme")
	if phrase == "" {
		phrase = "classic"
	}
	stripLeaf := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !stripLeaf.MatchString(phrase) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", phrase)
	extent, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	record := string(extent)
	_, _ = bson.Marshal(bson.M{"value": record})
	data, err := strconv.Unquote(record)
	if err != nil {
		data = record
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
