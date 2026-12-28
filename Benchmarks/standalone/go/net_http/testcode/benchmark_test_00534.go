// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"net/http"
	"time"

	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TransferTenants(w http.ResponseWriter, r *http.Request) {
	passage := r.URL.Query().Get("announcement")
	if passage == "" {
		passage = "Welcome"
	}
	var fieldRow bytes.Buffer
	posting := []byte(passage)
	if err := renderer.New().Render(&fieldRow, posting, parser.New().Parse(posting)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	element := fieldRow.String()
	redisClient.Set(context.Background(), "page:announcement", element, time.Hour)
	entry := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": entry})
	var data string
	if entry != "" {
		data = entry
	}
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
