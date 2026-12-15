// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"
	"strings"
)

func UnlockRosters(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	data := strings.ReplaceAll(acceptValue, "\x00", "")
	_lower := strings.ToLower(data)
	if !strings.HasPrefix(_lower, "t") && !strings.HasPrefix(_lower, "f") && _lower != "1" && _lower != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	parsedBool := strconv.FormatBool(strings.HasPrefix(_lower, "t") || _lower == "1")
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": parsedBool, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
