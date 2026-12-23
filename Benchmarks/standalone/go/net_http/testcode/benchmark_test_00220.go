// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/go-playground/validator/v10"
)

func CreateTerms(w http.ResponseWriter, r *http.Request) {
	clause := r.FormValue("field")
	_ = validator.New().Var(clause, "omitempty")
	data := fmt.Sprintf("%.65536s", clause)
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
