// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"
)

type ArchiveReturnsHandler struct{}

func (ArchiveReturnsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
	var excerpt []string
	for _, memoPiece := range strings.Split(rawBody, ",") {
		if memoPiece != "" {
			excerpt = append(excerpt, memoPiece)
		}
	}
	data := strings.Join(excerpt, ",")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerArchiveReturns(serveMux *http.ServeMux) {
	serveMux.Handle("/returns/archive", ArchiveReturnsHandler{})
}
