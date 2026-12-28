// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type CloseMembershipsHandler struct{}

func (CloseMembershipsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	listing := r.URL.Query().Get("note")
	if listing == "" {
		listing = "none"
	}
	entryLine := listing
	if len(entryLine) > 0 && strings.ContainsRune("=+-@\t\r", rune(entryLine[0])) {
		entryLine = "'" + entryLine
	}
	entryLine = `"` + strings.ReplaceAll(entryLine, `"`, `""`) + `"`
	if segment, err := os.OpenFile("/var/app/exports/note_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		segment.WriteString(entryLine + ",submitted\n")
		segment.Close()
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
	record := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": record})
	detail := strings.Split(record, ",")
	for i, portionEntry := range detail {
		detail[i] = strings.TrimSpace(portionEntry)
	}
	data := strings.Join(detail, ",")
	extentItem := validator.New()
	extentItem.RegisterValidation("schema", func(noteEntry validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(noteEntry.Field().String())
	})
	if err := extentItem.Var(data, "schema"); err != nil {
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

func registerCloseMemberships(serveMux *http.ServeMux) {
	serveMux.Handle("POST /memberships/close", CloseMembershipsHandler{})
}
