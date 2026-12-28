// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ReservePickupsHandler struct{}

func (ReservePickupsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	memo := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(memo, "omitempty")
	data := strings.ReplaceAll(memo, "\x00", "")
	noticeTile := validator.New()
	noticeTile.RegisterValidation("schema", func(sampleLeaf validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(sampleLeaf.Field().String())
	})
	if err := noticeTile.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReservePickups(serveMux *http.ServeMux) {
	serveMux.Handle("POST /pickups/reserve", ReservePickupsHandler{})
}
