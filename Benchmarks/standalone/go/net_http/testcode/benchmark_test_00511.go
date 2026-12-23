// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"html/template"
	"net/http"
	"strings"

	"github.com/microcosm-cc/bluemonday"
)

func ReserveShipments(w http.ResponseWriter, r *http.Request) {
	slot := r.Header.Get("Referer")
	var quoteExtent strings.Builder
	fmt.Fprintf(&quoteExtent, "%s", slot)
	data := quoteExtent.String()
	processed := bluemonday.UGCPolicy().Sanitize(data)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}
