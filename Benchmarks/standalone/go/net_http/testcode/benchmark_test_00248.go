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

type ListLeasesHandler struct{}

func (ListLeasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var listing struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&listing); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	tileColumn := listing.Payload
	_, _ = bson.Marshal(bson.M{"value": tileColumn})
	data := strings.TrimFunc(tileColumn, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	record := r.Header.Get("X-Order")
	if record == "" {
		record = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(record) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Order", record)
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerListLeases(serveMux *http.ServeMux) {
	serveMux.Handle("POST /leases/list", ListLeasesHandler{})
}
