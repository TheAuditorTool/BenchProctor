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

func ApprovePayouts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.Header.Get("Accept")
	var data string
	if len(summary) > 0 {
		data = summary
	} else {
		data = "default"
	}
	signoff := r.Header.Get("X-Signoff")
	if signoff == "" {
		signoff = "Regards"
	}
	var phrasePanel bytes.Buffer
	if err := goldmark.New().Convert([]byte(signoff), &phrasePanel); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	signoffProcessed := phrasePanel.String()
	redisClient.Set(context.Background(), "page:signoff", signoffProcessed, time.Hour)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerApprovePayouts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/payouts/approve", func(w http.ResponseWriter, r *http.Request) { ApprovePayouts(w, r) })
}
