// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func DuplicateArticles(w http.ResponseWriter, r *http.Request) {
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	data := fmt.Sprintf("%.65536s", hostValue)
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
