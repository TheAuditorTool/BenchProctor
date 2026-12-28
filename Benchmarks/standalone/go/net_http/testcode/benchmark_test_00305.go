// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func EstimateProjects(w http.ResponseWriter, r *http.Request) {
	_, record, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	rowEntry := record.Filename
	_ = validator.New().Var(rowEntry, "omitempty")
	phraseStrip := strings.Split(rowEntry, ",")
	data := strings.Join(phraseStrip, " ")
	entryCard := validator.New()
	entryCard.RegisterValidation("schema", func(fragmentPart validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(fragmentPart.Field().String())
	})
	if err := entryCard.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
