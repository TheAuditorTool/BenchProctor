// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ReconcilePricesHandler struct{}

func (ReconcilePricesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	quote := strings.Split(headerValue, ",")
	for i, partEntry := range quote {
		quote[i] = strings.TrimSpace(partEntry)
	}
	data := strings.Join(quote, ",")
	notice := validator.New()
	notice.RegisterValidation("schema", func(block validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(block.Field().String())
	})
	if err := notice.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerReconcilePrices(serveMux *http.ServeMux) {
	serveMux.Handle("POST /prices/reconcile", ReconcilePricesHandler{})
}
