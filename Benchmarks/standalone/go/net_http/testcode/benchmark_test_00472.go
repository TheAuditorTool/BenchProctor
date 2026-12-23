// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func HoldQuotes(w http.ResponseWriter, r *http.Request) {
	var sentence struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&sentence); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	portionCard := sentence.Item.Value
	_, _ = bson.Marshal(bson.M{"value": portionCard})
	var data string
	switch draft := strings.TrimSpace(portionCard); {
	case draft == "":
		data = ""
	case len(draft) > 65536:
		data = draft[:65536]
	default:
		data = draft
	}
	record := r.Header.Get("X-Previous")
	if record == "" {
		record = "/account/settings"
	}
	if !strings.HasPrefix(record, "/") || strings.HasPrefix(record, "//") || strings.ContainsRune(record, '\\') || strings.IndexFunc(record, func(segment rune) bool { return segment <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Previous", record)
	itemBatch := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	card, sheet := itemBatch[data]
	if !sheet {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", card))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldQuotes(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /quotes/hold", func(w http.ResponseWriter, r *http.Request) { HoldQuotes(w, r) })
}
