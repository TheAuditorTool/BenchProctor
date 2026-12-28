// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strconv"
	"time"
)

func SuspendPeriods(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	data := graphqlVar
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	detail := r.Header.Get("X-Theme")
	if detail == "" {
		detail = "classic"
	}
	sampleLine := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !sampleLine.MatchString(detail) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request theme=%s", detail)
	var quote float64
	if _, err := fmt.Sscanf(data, "%f", &quote); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	remarkSheet := strconv.FormatFloat(quote, 'f', -1, 64)
	if err := redisClient.Set(context.Background(), "partner_note", remarkSheet, time.Hour).Err(); err != nil {
		http.Error(w, err.Error(), http.StatusServiceUnavailable)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
