// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html/template"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReserveBranches(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = validator.New().Var(tagHeader, "omitempty")
	var data string
	if len(tagHeader) > 0 {
		data = tagHeader
	} else {
		data = "default"
	}
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(template.HTMLEscapeString(data))
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerReserveBranches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /branches/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveBranches(w, r) })
}
