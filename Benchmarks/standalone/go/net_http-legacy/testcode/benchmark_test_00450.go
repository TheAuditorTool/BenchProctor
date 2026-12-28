// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ShowForecasts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := r.Header.Get("Accept")
	_ = validator.New().Var(notice, "omitempty")
	data := strings.ReplaceAll(notice, "\x00", "")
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

func registerShowForecasts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/forecasts/show", func(w http.ResponseWriter, r *http.Request) { ShowForecasts(w, r) })
}
