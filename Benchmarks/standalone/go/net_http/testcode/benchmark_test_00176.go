// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BenchmarkTest00176(w http.ResponseWriter, r *http.Request) {
	pathValue := strings.TrimPrefix(r.URL.Path, "/api/")
	segments := strings.Split(pathValue, ",")
	data := strings.Join(segments, " ")
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
