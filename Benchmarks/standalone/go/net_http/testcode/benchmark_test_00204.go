// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ShowPricesHandler struct{}

func (ShowPricesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	column := r.URL.Query().Get("locale")
	if column == "" {
		column = "en_US"
	}
	postingStack := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !postingStack.MatchString(column) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?locale=" + url.QueryEscape(column) + ">; rel=\"self\"")
	subject, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	segment := string(subject)
	_ = validator.New().Var(segment, "omitempty")
	data := strings.TrimFunc(segment, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowPrices(serveMux *http.ServeMux) {
	serveMux.Handle("POST /prices/show", ShowPricesHandler{})
}
