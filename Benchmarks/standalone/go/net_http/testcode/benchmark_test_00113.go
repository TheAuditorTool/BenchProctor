// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func PauseClaims(w http.ResponseWriter, r *http.Request) {
	listing := r.Header.Values("X-Tag")
	var noteCard string
	if len(listing) > 0 {
		noteCard = listing[0]
	}
	_ = (&yaml.Node{}).Encode(noteCard)
	record := validator.New()
	record.RegisterValidation("schema", func(heading validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(heading.Field().String())
	})
	if err := record.Var(noteCard, "schema"); err != nil {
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
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {noteCard, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
