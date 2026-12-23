// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type RateTermsHandler struct{}

func (RateTermsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile := r.FormValue("multipart_field")
	_ = validator.New().Var(tile, "omitempty")
	assembleStack := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(assembleStack, tile)
	sampleGroup := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	item, clause := sampleGroup[data]
	if !clause {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.RedirectHandler(item, http.StatusFound).ServeHTTP(w, r)
}

func registerRateTerms(serveMux *http.ServeMux) {
	serveMux.Handle("/terms/rate", RateTermsHandler{})
}
