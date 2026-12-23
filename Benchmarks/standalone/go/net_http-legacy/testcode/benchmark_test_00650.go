// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html/template"
	"net/http"
	"time"

	"github.com/yuin/goldmark"
)

func PinDispatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph := r.Header.Get("Accept")
	var data string
	if len(paragraph) > 0 {
		data = paragraph
	} else {
		data = "default"
	}
	signoff := r.Header.Get("X-Signoff")
	if signoff == "" {
		signoff = "Regards"
	}
	var detailUnit bytes.Buffer
	if err := goldmark.New().Convert([]byte(signoff), &detailUnit); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	signoffProcessed := detailUnit.String()
	redisClient.Set(context.Background(), "page:signoff", signoffProcessed, time.Hour)
	var summary bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &summary); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := summary.String()
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}
