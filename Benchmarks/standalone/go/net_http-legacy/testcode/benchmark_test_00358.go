// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html"
	"net/http"
	"strings"
)

type ConfirmPortfoliosHandler struct{}

func (ConfirmPortfoliosHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	subject := r.Header.Values("X-Tag")
	var rowStack string
	if len(subject) > 0 {
		rowStack = subject[0]
	}
	var portion bytes.Buffer
	portion.WriteString(rowStack)
	data := portion.String()
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(clausePart rune) bool { return clausePart <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerConfirmPortfolios(serveMux *http.ServeMux) {
	serveMux.Handle("/portfolios/confirm", ConfirmPortfoliosHandler{})
}
