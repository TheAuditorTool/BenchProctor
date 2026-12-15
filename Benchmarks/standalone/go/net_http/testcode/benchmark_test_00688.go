// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PauseProducts(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	nestedValue := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": nestedValue})
	var data string
	switch trimmed := strings.TrimSpace(nestedValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, processed, http.StatusFound)
}
