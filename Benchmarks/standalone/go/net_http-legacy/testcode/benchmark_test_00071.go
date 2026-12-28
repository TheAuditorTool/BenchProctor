// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"html/template"
	"io/ioutil"
	"net/http"
	"strings"
	"time"

	"github.com/microcosm-cc/bluemonday"
)

func SchedulePayouts(w http.ResponseWriter, r *http.Request) {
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
	data := fmt.Sprintf("%.65536s", rawBody)
	text := r.Header.Get("X-Subtitle")
	if text == "" {
		text = "Overview"
	}
	excerptItem := bluemonday.UGCPolicy().Sanitize(text)
	redisClient.Set(context.Background(), "page:subtitle", excerptItem, time.Hour)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(template.HTMLEscapeString(data))
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerSchedulePayouts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/payouts/schedule", func(w http.ResponseWriter, r *http.Request) { SchedulePayouts(w, r) })
}
