// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReconcileLocations(w http.ResponseWriter, r *http.Request) {
	basicUser, _, _ := r.BasicAuth()
	_ = validator.New().Var(basicUser, "omitempty")
	data := strings.Join(strings.FieldsFunc(basicUser, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}
