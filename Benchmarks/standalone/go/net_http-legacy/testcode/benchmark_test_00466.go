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

func RateVenues(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.URL.Query().Get("compact")
	if caption == "" {
		caption = "false"
	}
	snapshotLot := strings.ToLower(caption)
	if !strings.HasPrefix(snapshotLot, "t") && !strings.HasPrefix(snapshotLot, "f") && snapshotLot != "1" && snapshotLot != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	part := strconv.FormatBool(strings.HasPrefix(snapshotLot, "t") || snapshotLot == "1")
	log.Printf("request compact=%s", part)
	panel := r.Header.Get("Referer")
	_ = jwt.MapClaims{"value": panel}
	var data string
	if panel != "" {
		data = panel
	}
	extent := strings.ToLower(data)
	if !strings.HasPrefix(extent, "t") && !strings.HasPrefix(extent, "f") && extent != "1" && extent != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	itemRow := strconv.FormatBool(strings.HasPrefix(extent, "t") || extent == "1")
	if err := redisClient.Set(context.Background(), "verified_partner_tier", itemRow, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
