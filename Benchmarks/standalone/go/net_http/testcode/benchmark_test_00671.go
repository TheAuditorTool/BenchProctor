// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func HoldReturns(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": record})
	captionStrip := strings.Split(record, ",")
	data := strings.Join(captionStrip, " ")
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(section rune) bool { return section <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
