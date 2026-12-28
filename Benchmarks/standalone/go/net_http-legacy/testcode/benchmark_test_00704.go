// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func ReopenQuotes(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memo := r.Header.Values("X-Tag")
	var quoteEntry string
	if len(memo) > 0 {
		quoteEntry = memo[0]
	}
	_ = (&yaml.Node{}).Encode(quoteEntry)
	data := strings.ReplaceAll(quoteEntry, "\x00", "")
	piece := data
	if len(piece) > 0 && strings.ContainsRune("=+-@\t\r", rune(piece[0])) {
		piece = "'" + piece
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{piece, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
