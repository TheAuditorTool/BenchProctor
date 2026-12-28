// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/base64"
	"net/http"
	"regexp"
	"time"

	"github.com/go-playground/validator/v10"
)

type UpdateRewardsHandler struct{}

func (UpdateRewardsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	tile, _ := base64.StdEncoding.DecodeString(authHeader)
	data := string(tile)
	contentStrip := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !contentStrip.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUpdateRewards(serveMux *http.ServeMux) {
	serveMux.Handle("/rewards/update", UpdateRewardsHandler{})
}
