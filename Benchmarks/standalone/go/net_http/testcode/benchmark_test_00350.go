// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	texttemplate "text/template"
)

func ReserveProposals(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("User-Agent")
	data := fmt.Sprintf("%.65536s", heading)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
