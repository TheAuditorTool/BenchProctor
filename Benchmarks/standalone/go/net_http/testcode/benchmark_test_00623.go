// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"

	"github.com/microcosm-cc/bluemonday"
)

func ArchiveRentals(w http.ResponseWriter, r *http.Request) {
	element, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	recordPanel := string(element)
	data := strings.TrimFunc(recordPanel, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	processed := bluemonday.UGCPolicy().Sanitize(data)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerArchiveRentals(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rentals/archive", func(w http.ResponseWriter, r *http.Request) { ArchiveRentals(w, r) })
}
