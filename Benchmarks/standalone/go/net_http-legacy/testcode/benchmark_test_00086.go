// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func AssignForecasts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sentence := r.Header.Get("Accept")
	var excerptField []string
	for _, segment := range strings.Split(sentence, ",") {
		if segment != "" {
			excerptField = append(excerptField, segment)
		}
	}
	data := strings.Join(excerptField, ",")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
