// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"time"

	"github.com/go-playground/validator/v10"
)

func PriceInstallments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), headerValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPriceInstallments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/installments/price", func(w http.ResponseWriter, r *http.Request) { PriceInstallments(w, r) })
}
