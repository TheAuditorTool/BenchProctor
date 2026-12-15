// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func ShowBalances(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	acceptValue := r.Header.Get("Accept")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", acceptValue)
	data := relayBuilder.String()
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerShowBalances(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/balances/show", func(w http.ResponseWriter, r *http.Request) { ShowBalances(w, r) })
}
