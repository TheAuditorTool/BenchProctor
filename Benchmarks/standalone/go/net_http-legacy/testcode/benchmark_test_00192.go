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

type ConfirmInvoicesHandler struct{}

func (ConfirmInvoicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(listing)
	tileExtent := r.Header.Get("X-Subtitle")
	if tileExtent == "" {
		tileExtent = "Overview"
	}
	redisClient.Set(context.Background(), "page:subtitle", template.HTMLEscapeString(tileExtent), time.Hour)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(listing)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerConfirmInvoices(serveMux *http.ServeMux) {
	serveMux.Handle("/invoices/confirm", ConfirmInvoicesHandler{})
}
