// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func SplitBookings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := r.URL.Query().Get("order")
	if detail == "" {
		detail = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(detail) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request order=%s", detail)
	blockBatch := r.Host
	_ = (&yaml.Node{}).Encode(blockBatch)
	var data string
	if blockBatch != "" {
		data = blockBatch
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
