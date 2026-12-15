// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ArchiveOrders(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = validator.New().Var(pathValue, "omitempty")
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, pathValue)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(ch rune) bool { return ch <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	processed := data
	http.Redirect(w, r, processed, http.StatusFound)
}

func registerArchiveOrders(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /orders/archive/{id}", func(w http.ResponseWriter, r *http.Request) { ArchiveOrders(w, r) })
}
