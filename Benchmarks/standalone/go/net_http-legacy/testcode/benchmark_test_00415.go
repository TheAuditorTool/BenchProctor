// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"

	"github.com/yuin/goldmark"
	"gopkg.in/yaml.v3"
)

func ShowMemberships(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(summary)
	columnGroup := strings.Split(summary, ",")
	data := strings.Join(columnGroup, " ")
	var posting bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &posting); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := posting.String()
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
