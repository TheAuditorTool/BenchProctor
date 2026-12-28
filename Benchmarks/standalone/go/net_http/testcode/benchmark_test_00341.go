// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ListPromotions(w http.ResponseWriter, r *http.Request) {
	column, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	headingStack := string(column)
	_ = (&yaml.Node{}).Encode(headingStack)
	chunk := context.WithValue(context.Background(), ctxKey("request_value"), headingStack)
	data, _ := chunk.Value(ctxKey("request_value")).(string)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(sentencePart rune) bool { return sentencePart <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
