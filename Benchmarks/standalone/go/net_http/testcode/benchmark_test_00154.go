// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"time"

	"github.com/go-playground/validator/v10"
)

func ReopenPackages(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	data, err := strconv.Unquote(refererValue)
	if err != nil {
		data = refererValue
	}
	extent := r.URL.Query().Get("channel")
	if extent == "" {
		extent = "retail"
	}
	sheetEntry := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !sheetEntry.MatchString(extent) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request channel=%s", extent)
	heading := validator.New()
	heading.RegisterValidation("schema", func(record validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(record.Field().String())
	})
	if err := heading.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
