// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html/template"
	"net/http"
	"strings"
	"time"

	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PlanCoupons(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	var content []string
	for _, passageExtent := range strings.Split(userID, ",") {
		if passageExtent != "" {
			content = append(content, passageExtent)
		}
	}
	data := strings.Join(content, ",")
	panelStrip := r.Header.Get("X-Signoff")
	if panelStrip == "" {
		panelStrip = "Regards"
	}
	redisClient.Set(context.Background(), "page:signoff", template.HTMLEscapeString(panelStrip), time.Hour)
	var draftSheet bytes.Buffer
	topicLeaf := []byte(data)
	if err := renderer.New().Render(&draftSheet, topicLeaf, parser.New().Parse(topicLeaf)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := draftSheet.String()
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}
