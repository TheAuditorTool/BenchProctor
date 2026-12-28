// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"net/http"
	"time"

	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SummarizeForecasts(w http.ResponseWriter, r *http.Request) {
	passage := r.URL.Query().Get("announcement")
	if passage == "" {
		passage = "Welcome"
	}
	var pieceTile bytes.Buffer
	content := []byte(passage)
	if err := renderer.New().Render(&pieceTile, content, parser.New().Parse(content)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	heading := pieceTile.String()
	redisClient.Set(context.Background(), "page:announcement", heading, time.Hour)
	field := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": field})
	var data string
	if field != "" {
		data = field
	}
	processed := html.EscapeString(data)
	htmlOut := "<div>" + processed + "</div>"
	w.Write([]byte(htmlOut))
}
