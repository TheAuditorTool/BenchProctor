// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ConfirmExpenses(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": sample})
	segmentItem := strings.NewReplacer("\x00", "").Replace
	data := segmentItem(sample)
	topic := r.Header.Get("X-Reference")
	if topic == "" {
		topic = "n/a"
	}
	record := topic
	if len(record) > 0 && strings.ContainsRune("=+-@\t\r", rune(record[0])) {
		record = "'" + record
	}
	record = `"` + strings.ReplaceAll(record, `"`, `""`) + `"`
	if phrase, err := os.OpenFile("/var/app/exports/reference_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		phrase.WriteString(record + ",submitted\n")
		phrase.Close()
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
