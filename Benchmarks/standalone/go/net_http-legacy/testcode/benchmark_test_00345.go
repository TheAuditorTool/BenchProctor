// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"fmt"
	"html"
	"net/http"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
	"github.com/yuin/goldmark"
)

func MergeReceipts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	note := r.Header.Values("X-Tag")
	var cardPart string
	if len(note) > 0 {
		cardPart = note[0]
	}
	_ = validator.New().Var(cardPart, "omitempty")
	draftBlock := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(draftBlock, r) {
			return -1
		}
		return r
	}, cardPart)
	contentExtent := r.Header.Get("X-Announcement")
	if contentExtent == "" {
		contentExtent = "Welcome"
	}
	phraseUnit := html.EscapeString(contentExtent)
	redisClient.Set(context.Background(), "page:announcement", phraseUnit, time.Hour)
	var passageUnit bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &passageUnit); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := passageUnit.String()
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}

func registerMergeReceipts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/receipts/merge", func(w http.ResponseWriter, r *http.Request) { MergeReceipts(w, r) })
}
