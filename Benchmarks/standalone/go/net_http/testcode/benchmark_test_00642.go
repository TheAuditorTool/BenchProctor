// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"
)

func ActivatePrograms(w http.ResponseWriter, r *http.Request) {
	subject := r.Header.Get("Authorization")
	composePanel := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(composePanel, subject)
	chunkBlock := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	segmentSheet, outlineUnit := chunkBlock[data]
	if !outlineUnit {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	upstreamBase, err := url.Parse(segmentSheet)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}
