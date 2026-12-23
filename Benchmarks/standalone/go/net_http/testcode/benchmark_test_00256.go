// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func SplitCourses(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Values("X-Tag")
	var subjectEntry string
	if len(record) > 0 {
		subjectEntry = record[0]
	}
	_ = (&yaml.Node{}).Encode(subjectEntry)
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {subjectEntry, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
