// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"

	"github.com/yuin/goldmark"
)

func SubmitCampaigns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt := strings.TrimPrefix(r.URL.Path, "/submit/")
	captionBatch := strings.Split(excerpt, ",")
	data := strings.Join(captionBatch, " ")
	var sentence bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &sentence); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := sentence.String()
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
