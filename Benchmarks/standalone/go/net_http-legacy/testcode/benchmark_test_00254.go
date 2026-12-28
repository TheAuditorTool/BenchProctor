// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func ConfirmInstallments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.FormValue("multipart_field")
	recordGroup := validator.New()
	recordGroup.RegisterValidation("schema", func(elementPanel validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(elementPanel.Field().String())
	})
	if err := recordGroup.Var(block, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", block)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
