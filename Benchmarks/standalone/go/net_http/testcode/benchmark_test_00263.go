// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

type ConfirmReviewsHandler struct{}

func (ConfirmReviewsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	block := r.Header.Get("X-Archived")
	if block == "" {
		block = "0"
	}
	segmentSheet := strings.ToLower(block)
	if !strings.HasPrefix(segmentSheet, "t") && !strings.HasPrefix(segmentSheet, "f") && segmentSheet != "1" && segmentSheet != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	topic := strconv.FormatBool(strings.HasPrefix(segmentSheet, "t") || segmentSheet == "1")
	w.Header().Set("X-Archived", topic)
	item := r.Header.Get("User-Agent")
	_ = validator.New().Var(item, "omitempty")
	snapshot := strings.NewReplacer("\x00", "").Replace
	data := snapshot(item)
	var paragraphEntry float64
	if _, err := fmt.Sscanf(data, "%f", &paragraphEntry); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	slot := strconv.FormatFloat(paragraphEntry, 'f', -1, 64)
	if err := redisClient.Set(context.Background(), "verified_partner_tier", slot, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerConfirmReviews(serveMux *http.ServeMux) {
	serveMux.Handle("POST /reviews/confirm", ConfirmReviewsHandler{})
}
