// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"html/template"
	"io/ioutil"
	"net/http"
	"strings"
	"time"
)

func ConfirmCampaigns(w http.ResponseWriter, r *http.Request) {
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
	data, _ := strings.CutPrefix(rawBody, "\ufeff")
	excerpt := r.URL.Query().Get("announcement")
	if excerpt == "" {
		excerpt = "Welcome"
	}
	redisClient.Set(context.Background(), "page:announcement", template.HTMLEscapeString(excerpt), time.Hour)
	processed := html.EscapeString(data)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}
