// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type ConfirmProposalsHandler struct{}

func (ConfirmProposalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	entry := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(entry, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(entry)[1]
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerConfirmProposals(serveMux *http.ServeMux) {
	serveMux.Handle("POST /proposals/confirm", ConfirmProposalsHandler{})
}
