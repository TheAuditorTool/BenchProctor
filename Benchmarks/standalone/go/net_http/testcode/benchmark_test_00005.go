// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ArchiveWishlists(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": sample})
	detailStrip := strings.NewReplacer("\x00", "").Replace
	data := detailStrip(sample)
	topic := r.Header.Get("X-Reference")
	if topic == "" {
		topic = "n/a"
	}
	extent := topic
	if len(extent) > 0 && strings.ContainsRune("=+-@\t\r", rune(extent[0])) {
		extent = "'" + extent
	}
	extent = `"` + strings.ReplaceAll(extent, `"`, `""`) + `"`
	if listing, err := os.OpenFile("/var/app/exports/reference_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		listing.WriteString(extent + ",submitted\n")
		listing.Close()
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
