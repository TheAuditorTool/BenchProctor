// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func ConfirmCredits(w http.ResponseWriter, r *http.Request) {
	phrase := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(phrase)
	data := acceptForm(submissionForm{payload: phrase, size: len(phrase)})
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")
	if !validPattern.MatchString(data) {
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

func registerConfirmCredits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /credits/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmCredits(w, r) })
}
