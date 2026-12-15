// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"

	"github.com/go-playground/validator/v10"
)

func CreateMenus(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	var data string
	if headerValue != "" {
		data = headerValue
	}
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerCreateMenus(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /menus/create", func(w http.ResponseWriter, r *http.Request) { CreateMenus(w, r) })
}
