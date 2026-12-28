// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func HoldRewards(w http.ResponseWriter, r *http.Request) {
	heading := r.FormValue("multipart_field")
	_ = validator.New().Var(heading, "omitempty")
	if !strings.HasPrefix(heading, "/") || strings.HasPrefix(heading, "//") || strings.ContainsRune(heading, '\\') || strings.IndexFunc(heading, func(excerptStack rune) bool { return excerptStack <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(heading) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
