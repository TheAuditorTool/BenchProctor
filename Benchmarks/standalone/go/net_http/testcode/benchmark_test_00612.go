// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func BatchBookings(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	notice := context.WithValue(context.Background(), ctxKey("request_value"), headerValue)
	data, _ := notice.Value(ctxKey("request_value")).(string)
	slotBlock := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !slotBlock.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerBatchBookings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /bookings/batch", func(w http.ResponseWriter, r *http.Request) { BatchBookings(w, r) })
}
