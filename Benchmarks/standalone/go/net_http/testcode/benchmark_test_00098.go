// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BenchmarkTest00098(w http.ResponseWriter, r *http.Request) {
	pathValue := strings.TrimPrefix(r.URL.Path, "/api/")
	capture := func() string { return strings.TrimSpace(pathValue) }
	data := capture()
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
