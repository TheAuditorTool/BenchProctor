// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"
)

func ScheduleReceipts(w http.ResponseWriter, r *http.Request) {
	var note struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&note); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	columnBlock := note.Item.Value
	data := strings.TrimFunc(columnBlock, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var listing int
	if _, err := fmt.Sscanf(data, "%d", &listing); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	topicPage := strconv.Itoa(max(0, min(listing, 2147483647)))
	requested, err := strconv.Atoi(topicPage)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	captionField := int32(requested + 1)
	w.Header().Set("X-Alloc-Size", strconv.Itoa(int(captionField)))
}
