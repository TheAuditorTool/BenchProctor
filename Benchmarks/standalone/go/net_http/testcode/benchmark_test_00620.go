// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SummarizeCarriers(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = validator.New().Var(pathValue, "omitempty")
	data := strings.TrimFunc(pathValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	http.Redirect(w, r, data, http.StatusFound)
}
