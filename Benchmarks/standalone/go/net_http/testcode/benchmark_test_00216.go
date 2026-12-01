// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BenchmarkTest00216(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	trimField := func(v string) string { return strings.TrimSpace(v) }
	data := trimField(headerValue)
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
