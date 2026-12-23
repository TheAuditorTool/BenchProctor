// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

func SplitPayments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	entry := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": entry}
	data := strings.TrimFunc(entry, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitPayments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/payments/split", func(w http.ResponseWriter, r *http.Request) { SplitPayments(w, r) })
}
