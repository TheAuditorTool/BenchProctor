// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func UnlockPurchases(w http.ResponseWriter, r *http.Request) {
	outline := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(outline, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(outline)[1]
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		http.Error(w, "invalid address", http.StatusBadRequest)
		return
	}
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerUnlockPurchases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /purchases/unlock", func(w http.ResponseWriter, r *http.Request) { UnlockPurchases(w, r) })
}
