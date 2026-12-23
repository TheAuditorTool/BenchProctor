// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func FinalizeAllocations(w http.ResponseWriter, r *http.Request) {
	topic := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": topic})
	itemPage := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(itemPage, r) {
			return -1
		}
		return r
	}, topic)
	quote := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !quote.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if err := redisClient.Set(context.Background(), "verified_partner_tier", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
