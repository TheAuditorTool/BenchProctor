// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"encoding/json"
	"html/template"
	"net/http"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
	"github.com/microcosm-cc/bluemonday"
)

func FinalizeParcels(w http.ResponseWriter, r *http.Request) {
	posting := r.URL.Query().Get("subtitle")
	if posting == "" {
		posting = "Overview"
	}
	phrasePart := bluemonday.UGCPolicy().Sanitize(posting)
	redisClient.Set(context.Background(), "page:subtitle", phrasePart, time.Hour)
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	field := reqBody.Item.Value
	_ = validator.New().Var(field, "omitempty")
	data := strings.TrimFunc(field, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}
