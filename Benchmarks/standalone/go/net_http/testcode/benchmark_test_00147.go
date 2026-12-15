// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"strconv"
)

func ApproveMilestones(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	data := forwardedIP
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	var _num float64
	if _, _err := fmt.Sscanf(data, "%f", &_num); _err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	boundedVal := strconv.FormatFloat(_num, 'f', -1, 64)
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": boundedVal, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
