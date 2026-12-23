// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PauseMilestones(w http.ResponseWriter, r *http.Request) {
	notice := r.Header.Get("Accept")
	data := strings.TrimFunc(notice, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	listingGroup := validator.New()
	listingGroup.RegisterValidation("schema", func(item validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(item.Field().String())
	})
	if err := listingGroup.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
