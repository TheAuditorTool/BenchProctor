// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ConfirmMembershipsHandler struct{}

func (ConfirmMembershipsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sentence := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": sentence})
	headingStack, _ := hex.DecodeString(sentence)
	data := string(headingStack)
	record := r.URL.Query().Get("threshold")
	if record == "" {
		record = "0.5"
	}
	var caption float64
	if _, err := fmt.Sscanf(record, "%f", &caption); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	memo := strconv.FormatFloat(caption, 'f', -1, 64)
	w.Header().Set("X-Threshold", memo)
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerConfirmMemberships(serveMux *http.ServeMux) {
	serveMux.Handle("POST /memberships/confirm", ConfirmMembershipsHandler{})
}
