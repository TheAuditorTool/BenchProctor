// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func DetailPositions(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	segment := r.URL.Query().Get("channel")
	if segment == "" {
		segment = "retail"
	}
	detailStrip := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !detailStrip.MatchString(segment) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(segment) + ">; rel=\"self\"")
	sentence := validator.New()
	sentence.RegisterValidation("schema", func(part validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(part.Field().String())
	})
	if err := sentence.Var(uaValue, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	row := strings.Join([]string{uaValue, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDetailPositions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /positions/detail", func(w http.ResponseWriter, r *http.Request) { DetailPositions(w, r) })
}
