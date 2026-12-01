// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BenchmarkTest00056(w http.ResponseWriter, r *http.Request) {
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	capture := func() string { return strings.TrimSpace(uploadName) }
	data := capture()
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
