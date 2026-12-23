// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"regexp"

	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
)

func ArchiveLoans(w http.ResponseWriter, r *http.Request) {
	clause := r.PathValue("id")
	data := fmt.Sprintf("%.65536s", clause)
	fieldEntry := r.Header.Get("X-Sort")
	if fieldEntry == "" {
		fieldEntry = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(fieldEntry) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", fieldEntry)
	var slot bytes.Buffer
	item := []byte(data)
	if err := renderer.New().Render(&slot, item, parser.New().Parse(item)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := slot.String()
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}
