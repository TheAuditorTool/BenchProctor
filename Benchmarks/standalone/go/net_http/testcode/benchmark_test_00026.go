// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
)

func ResumeRosters(w http.ResponseWriter, r *http.Request) {
	var page struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&page); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	phraseField := page.Payload
	var item strings.Builder
	fmt.Fprintf(&item, "%s", phraseField)
	data := item.String()
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerResumeRosters(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rosters/resume", func(w http.ResponseWriter, r *http.Request) { ResumeRosters(w, r) })
}
