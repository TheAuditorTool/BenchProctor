// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type PricePickupsHandler struct{}

func (PricePickupsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	multipartValue := r.FormValue("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	data := strings.TrimFunc(multipartValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerPricePickups(serveMux *http.ServeMux) {
	serveMux.Handle("/pickups/price", PricePickupsHandler{})
}
