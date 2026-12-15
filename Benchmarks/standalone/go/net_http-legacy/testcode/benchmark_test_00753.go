// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"time"

	"github.com/go-playground/validator/v10"
)

type RescheduleVisitsHandler struct{}

func (RescheduleVisitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_ = validator.New().Var(uploadName, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), uploadName)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRescheduleVisits(serveMux *http.ServeMux) {
	serveMux.Handle("/visits/reschedule", RescheduleVisitsHandler{})
}
