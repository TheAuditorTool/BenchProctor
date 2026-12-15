// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func SuspendPrices(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	data, unquoteErr := strconv.Unquote(headerValue)
	if unquoteErr != nil {
		data = headerValue
	}
	validate := validator.New()
	validate.RegisterValidation("schema", func(fl validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(fl.Field().String())
	})
	if err := validate.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	if sessionCookie, cookieErr := r.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", processed, sessionCookie.Value)
	}
}

func registerSuspendPrices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /prices/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendPrices(w, r) })
}
