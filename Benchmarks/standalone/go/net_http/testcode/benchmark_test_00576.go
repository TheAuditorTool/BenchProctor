// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

func MergeReservations(w http.ResponseWriter, r *http.Request) {
	item := r.Header.Get("X-Archived")
	if item == "" {
		item = "0"
	}
	noteGroup := strings.ToLower(item)
	if !strings.HasPrefix(noteGroup, "t") && !strings.HasPrefix(noteGroup, "f") && noteGroup != "1" && noteGroup != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	snapshot := strconv.FormatBool(strings.HasPrefix(noteGroup, "t") || noteGroup == "1")
	w.Header().Set("X-Archived", snapshot)
	quote := r.Header.Get("User-Agent")
	_ = validator.New().Var(quote, "omitempty")
	block := strings.NewReplacer("\x00", "").Replace
	data := block(quote)
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
