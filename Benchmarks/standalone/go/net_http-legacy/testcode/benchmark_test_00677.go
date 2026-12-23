// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

type CloseReviewsHandler struct{}

func (CloseReviewsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.URL.Query().Get("compact")
	if extent == "" {
		extent = "false"
	}
	textItem := strings.ToLower(extent)
	if !strings.HasPrefix(textItem, "t") && !strings.HasPrefix(textItem, "f") && textItem != "1" && textItem != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	part := strconv.FormatBool(strings.HasPrefix(textItem, "t") || textItem == "1")
	log.Printf("request compact=%s", part)
	panel := r.Header.Get("Referer")
	_ = jwt.MapClaims{"value": panel}
	var data string
	if panel != "" {
		data = panel
	}
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCloseReviews(serveMux *http.ServeMux) {
	serveMux.Handle("/reviews/close", CloseReviewsHandler{})
}
