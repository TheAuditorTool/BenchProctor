// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func ReopenBranches(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	data := userID
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

func registerReopenBranches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /branches/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenBranches(w, r) })
}
