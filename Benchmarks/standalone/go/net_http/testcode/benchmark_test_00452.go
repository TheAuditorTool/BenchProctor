// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ReserveVehicles(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	data, unquoteErr := strconv.Unquote(headerValue)
	if unquoteErr != nil {
		data = headerValue
	}
	cell := data
	if len(cell) > 0 && strings.ContainsRune("=+-@\t\r", rune(cell[0])) {
		cell = "'" + cell
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{cell, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
