// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"time"
)

type UnlockBookingsHandler struct{}

func (UnlockBookingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(forwardedIP)[1]
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockBookings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /bookings/unlock", UnlockBookingsHandler{})
}
