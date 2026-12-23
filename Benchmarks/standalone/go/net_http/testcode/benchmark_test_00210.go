// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"html/template"
	"net/http"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func TrackAgreements(w http.ResponseWriter, r *http.Request) {
	panel := r.URL.Query().Get("subtitle")
	if panel == "" {
		panel = "Overview"
	}
	redisClient.Set(context.Background(), "page:subtitle", template.HTMLEscapeString(panel), time.Hour)
	stripBlock, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(stripBlock)
	var data string
	if len(stripBlock) > 0 {
		data = stripBlock
	} else {
		data = "default"
	}
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(template.HTMLEscapeString(data))
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerTrackAgreements(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /agreements/track", func(w http.ResponseWriter, r *http.Request) { TrackAgreements(w, r) })
}
