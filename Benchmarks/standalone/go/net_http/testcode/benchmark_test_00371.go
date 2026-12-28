// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"net/http"
	"strings"
)

func RateAllocations(w http.ResponseWriter, r *http.Request) {
	var row struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&row)
	outlineBatch := row.Variables["input"]
	data := strings.Join(strings.FieldsFunc(outlineBatch, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
