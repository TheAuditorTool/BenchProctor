// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"html/template"
	"net/http"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func CancelVehicles(w http.ResponseWriter, r *http.Request) {
	subjectGroup := r.URL.Query().Get("subtitle")
	if subjectGroup == "" {
		subjectGroup = "Overview"
	}
	redisClient.Set(context.Background(), "page:subtitle", template.HTMLEscapeString(subjectGroup), time.Hour)
	slot, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(slot)
	var data string
	if len(slot) > 0 {
		data = slot
	} else {
		data = "default"
	}
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
