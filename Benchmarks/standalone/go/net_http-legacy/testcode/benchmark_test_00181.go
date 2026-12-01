// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
)

func BenchmarkTest00181(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	refererValue := r.Header.Get("Referer")
	var data string
	if refererValue != "" {
		data = refererValue
	}
	processed := html.EscapeString(data)
	htmlOut := "<div>" + processed + "</div>"
	w.Write([]byte(htmlOut))
}
