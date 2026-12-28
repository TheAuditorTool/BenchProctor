// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReopenFleets(w http.ResponseWriter, r *http.Request) {
	caption := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": caption})
	captionExtent, _ := hex.DecodeString(caption)
	data := string(captionExtent)
	sentence := r.URL.Query().Get("threshold")
	if sentence == "" {
		sentence = "0.5"
	}
	var memo float64
	if _, err := fmt.Sscanf(sentence, "%f", &memo); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	note := strconv.FormatFloat(memo, 'f', -1, 64)
	w.Header().Set("X-Threshold", note)
	columnBatch := strings.ToLower(data)
	if !strings.HasPrefix(columnBatch, "t") && !strings.HasPrefix(columnBatch, "f") && columnBatch != "1" && columnBatch != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	record := strconv.FormatBool(strings.HasPrefix(columnBatch, "t") || columnBatch == "1")
	if err := redisClient.Set(context.Background(), "partner_note", record, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReopenFleets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /fleets/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenFleets(w, r) })
}
