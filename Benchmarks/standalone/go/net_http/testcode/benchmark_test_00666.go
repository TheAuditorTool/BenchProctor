// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"
	"time"
)

func MergeCollections(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	data := strings.ReplaceAll(forwardedHost, "\x00", "")
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerMergeCollections(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /collections/merge", func(w http.ResponseWriter, r *http.Request) { MergeCollections(w, r) })
}
