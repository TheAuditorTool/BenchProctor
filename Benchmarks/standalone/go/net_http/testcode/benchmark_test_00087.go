// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"html"
	"net/http"
	"strings"
)

func RateMilestones(w http.ResponseWriter, r *http.Request) {
	var item struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&item); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sheetRow := item.Payload
	var memo strings.Builder
	fmt.Fprintf(&memo, "%s", sheetRow)
	data := memo.String()
	processed := html.EscapeString(data)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerRateMilestones(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /milestones/rate", func(w http.ResponseWriter, r *http.Request) { RateMilestones(w, r) })
}
