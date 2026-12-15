// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type MergeRatingsHandler struct{}

func (MergeRatingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	var data string
	if fieldValue != "" {
		data = fieldValue
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	processed := data
	htmlOut := "<div>" + processed + "</div>"
	w.Write([]byte(htmlOut))
}

func registerMergeRatings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /ratings/merge", MergeRatingsHandler{})
}
