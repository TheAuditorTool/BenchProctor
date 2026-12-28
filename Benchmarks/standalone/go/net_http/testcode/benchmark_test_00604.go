// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"
	"time"
)

type ReserveRatingsHandler struct{}

func (ReserveRatingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("X-Forwarded-Host")
	var stripBatch []string
	for _, field := range strings.Split(record, ",") {
		if field != "" {
			stripBatch = append(stripBatch, field)
		}
	}
	data := strings.Join(stripBatch, ",")
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReserveRatings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /ratings/reserve", ReserveRatingsHandler{})
}
