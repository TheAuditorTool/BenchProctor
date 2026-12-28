// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ScheduleMemberships(w http.ResponseWriter, r *http.Request) {
	_, phrase, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	recordLeaf := phrase.Filename
	_ = validator.New().Var(recordLeaf, "omitempty")
	data := strings.Join(strings.FieldsFunc(recordLeaf, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerScheduleMemberships(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /memberships/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleMemberships(w, r) })
}
