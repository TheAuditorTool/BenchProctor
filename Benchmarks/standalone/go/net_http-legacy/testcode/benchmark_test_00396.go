// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func SettleDonations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := strings.TrimPrefix(r.URL.Path, "/donations/settle/")
	passageUnit := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(passageUnit, r) {
			return -1
		}
		return r
	}, summary)
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerSettleDonations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/donations/settle/", func(w http.ResponseWriter, r *http.Request) { SettleDonations(w, r) })
}
