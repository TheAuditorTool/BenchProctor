// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"strings"

	mdparser "github.com/yuin/goldmark/v2/parser"
	mdhtml "github.com/yuin/goldmark/v2/renderer/html"
)

type ShowPrescriptionsHandler struct{}

func (ShowPrescriptionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, pathValue)
	var mdBuf bytes.Buffer
	mdSource := []byte(data)
	if err := mdhtml.New().Render(&mdBuf, mdSource, mdparser.New().Parse(mdSource)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := mdBuf.String()
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}

func registerShowPrescriptions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /prescriptions/show/{id}", ShowPrescriptionsHandler{})
}
