// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"
)

func SettleStores(w http.ResponseWriter, r *http.Request) {
	element, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	panelPart := string(element)
	data := strings.TrimFunc(panelPart, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerSettleStores(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /stores/settle", func(w http.ResponseWriter, r *http.Request) { SettleStores(w, r) })
}
