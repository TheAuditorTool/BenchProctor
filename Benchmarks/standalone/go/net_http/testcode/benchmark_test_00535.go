// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"net/http"
	"strings"
)

func ReassignPurchases(w http.ResponseWriter, r *http.Request) {
	var block struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&block)
	contentStack := block.Variables["input"]
	var data string
	switch item := strings.TrimSpace(contentStack); {
	case item == "":
		data = ""
	case len(item) > 65536:
		data = item[:65536]
	default:
		data = item
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReassignPurchases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /purchases/reassign", func(w http.ResponseWriter, r *http.Request) { ReassignPurchases(w, r) })
}
