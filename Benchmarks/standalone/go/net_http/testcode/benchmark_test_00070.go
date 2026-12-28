// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ApprovePayouts(w http.ResponseWriter, r *http.Request) {
	_, summary, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	subjectCard := summary.Filename
	_ = validator.New().Var(subjectCard, "omitempty")
	record := strings.Split(subjectCard, ",")
	data := strings.Join(record, " ")
	validPattern := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
