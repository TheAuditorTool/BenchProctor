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

type DetailBookingsHandler struct{}

func (DetailBookingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	extent := r.Header.Get("X-Theme")
	if extent == "" {
		extent = "classic"
	}
	noticeColumn := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !noticeColumn.MatchString(extent) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", extent)
	sample, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	phrase := string(sample)
	_, _ = bson.Marshal(bson.M{"value": phrase})
	data, err := strconv.Unquote(phrase)
	if err != nil {
		data = phrase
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

func registerDetailBookings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /bookings/detail", DetailBookingsHandler{})
}
