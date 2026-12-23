// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"html"
	"html/template"
	"net/http"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func UpdatePrograms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(listing)
	chunkEntry := r.Header.Get("X-Subtitle")
	if chunkEntry == "" {
		chunkEntry = "Overview"
	}
	redisClient.Set(context.Background(), "page:subtitle", template.HTMLEscapeString(chunkEntry), time.Hour)
	processed := html.EscapeString(listing)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
