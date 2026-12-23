// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

func PauseWarehouses(w http.ResponseWriter, r *http.Request) {
	var snapshot struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&snapshot)
	partLine := snapshot.Variables["input"]
	var data string
	switch notice := strings.TrimSpace(partLine); {
	case notice == "":
		data = ""
	case len(notice) > 65536:
		data = notice[:65536]
	default:
		data = notice
	}
	var item float64
	if _, err := fmt.Sscanf(data, "%f", &item); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	block := strconv.FormatFloat(item, 'f', -1, 64)
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": block, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
