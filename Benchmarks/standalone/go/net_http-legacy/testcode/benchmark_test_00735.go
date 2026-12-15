// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"
)

func RateAssets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	data := strings.TrimFunc(rawBody, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
