// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PlanTours(w http.ResponseWriter, r *http.Request) {
	var sheet struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&sheet); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	postingCard := sheet.Item.Value
	_, _ = bson.Marshal(bson.M{"value": postingCard})
	var data string
	switch segment := strings.TrimSpace(postingCard); {
	case segment == "":
		data = ""
	case len(segment) > 65536:
		data = segment[:65536]
	default:
		data = segment
	}
	section := r.Header.Get("X-Previous")
	if section == "" {
		section = "/account/settings"
	}
	if !strings.HasPrefix(section, "/") || strings.HasPrefix(section, "//") || strings.ContainsRune(section, '\\') || strings.IndexFunc(section, func(card rune) bool { return card <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Previous", section)
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
