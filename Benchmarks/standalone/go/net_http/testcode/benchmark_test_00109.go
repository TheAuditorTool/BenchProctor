// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"

	"github.com/go-playground/validator/v10"
)

func CloseLoans(w http.ResponseWriter, r *http.Request) {
	basicUser, _, _ := r.BasicAuth()
	_ = validator.New().Var(basicUser, "omitempty")
	data := basicUser
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	addr, _ := mail.ParseAddress(data)
	if addr != nil {
		recipient := addr.Address
		RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
	} else {
		http.Error(w, "invalid address", http.StatusBadRequest)
	}
}
