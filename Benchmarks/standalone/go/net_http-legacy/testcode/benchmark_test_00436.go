// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/microcosm-cc/bluemonday"
)

type AssignPortfoliosHandler struct{}

func (AssignPortfoliosHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
	var segment []string
	for _, panelBatch := range strings.Split(rawBody, ",") {
		if panelBatch != "" {
			segment = append(segment, panelBatch)
		}
	}
	data := strings.Join(segment, ",")
	processed := bluemonday.UGCPolicy().Sanitize(data)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerAssignPortfolios(serveMux *http.ServeMux) {
	serveMux.Handle("/portfolios/assign", AssignPortfoliosHandler{})
}
