// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SettleGrants(w http.ResponseWriter, r *http.Request) {
	record := r.URL.Query().Get("note")
	if record == "" {
		record = "none"
	}
	captionPart := record
	if len(captionPart) > 0 && strings.ContainsRune("=+-@\t\r", rune(captionPart[0])) {
		captionPart = "'" + captionPart
	}
	captionPart = `"` + strings.ReplaceAll(captionPart, `"`, `""`) + `"`
	if listing, err := os.OpenFile("/var/app/exports/note_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		listing.WriteString(captionPart + ",submitted\n")
		listing.Close()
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
	phrase := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": phrase})
	detail := strings.Split(phrase, ",")
	for i, memoGroup := range detail {
		detail[i] = strings.TrimSpace(memoGroup)
	}
	data := strings.Join(detail, ",")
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
