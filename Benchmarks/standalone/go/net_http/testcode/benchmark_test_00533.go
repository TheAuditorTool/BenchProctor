// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func TrackCustomers(w http.ResponseWriter, r *http.Request) {
	heading := r.FormValue("multipart_field")
	_ = validator.New().Var(heading, "omitempty")
	data := heading
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	postingRow := validator.New()
	postingRow.RegisterValidation("schema", func(listing validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(listing.Field().String())
	})
	if err := postingRow.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTrackCustomers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /customers/track", func(w http.ResponseWriter, r *http.Request) { TrackCustomers(w, r) })
}
