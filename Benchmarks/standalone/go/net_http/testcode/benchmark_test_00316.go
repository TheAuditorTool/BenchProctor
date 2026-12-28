// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

func MergePlans(w http.ResponseWriter, r *http.Request) {
	part := r.URL.Query().Get("channel")
	if part == "" {
		part = "retail"
	}
	partRow := validator.New()
	partRow.RegisterValidation("schema", func(sentence validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(sentence.Field().String())
	})
	if err := partRow.Var(part, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request channel=%s", part)
	detail := r.FormValue("field")
	_ = validator.New().Var(detail, "omitempty")
	data := detail
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	phrase := data
	if len(phrase) > 0 && strings.ContainsRune("=+-@\t\r", rune(phrase[0])) {
		phrase = "'" + phrase
	}
	phrase = `"` + strings.ReplaceAll(phrase, `"`, `""`) + `"`
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", phrase, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
