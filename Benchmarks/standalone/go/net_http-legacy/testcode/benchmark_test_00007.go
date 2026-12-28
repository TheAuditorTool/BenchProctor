// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func SchedulePledges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fieldTile := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(fieldTile)
	data, err := strconv.Unquote(fieldTile)
	if err != nil {
		data = fieldTile
	}
	topicRow := validator.New()
	topicRow.RegisterValidation("schema", func(columnLine validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(columnLine.Field().String())
	})
	if err := topicRow.Var(data, "schema"); err != nil {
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

func registerSchedulePledges(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/pledges/schedule", func(w http.ResponseWriter, r *http.Request) { SchedulePledges(w, r) })
}
