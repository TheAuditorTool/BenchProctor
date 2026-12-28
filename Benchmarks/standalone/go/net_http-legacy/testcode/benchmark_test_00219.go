// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func EstimateDrivers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	chunk := r.URL.Query().Get("order")
	if chunk == "" {
		chunk = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(chunk) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request order=%s", chunk)
	elementItem := r.Host
	_ = (&yaml.Node{}).Encode(elementItem)
	var data string
	if elementItem != "" {
		data = elementItem
	}
	tile := strings.ToLower(data)
	if !strings.HasPrefix(tile, "t") && !strings.HasPrefix(tile, "f") && tile != "1" && tile != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	detailPanel := strconv.FormatBool(strings.HasPrefix(tile, "t") || tile == "1")
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": detailPanel, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
