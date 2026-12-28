// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func ReserveMenus(w http.ResponseWriter, r *http.Request) {
	segment := r.Header.Get("Accept")
	_ = validator.New().Var(segment, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(segment)[1]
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
