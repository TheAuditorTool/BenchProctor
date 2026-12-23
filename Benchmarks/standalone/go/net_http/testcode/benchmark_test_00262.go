// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ScheduleVendors(w http.ResponseWriter, r *http.Request) {
	topic := r.Host
	_ = (&yaml.Node{}).Encode(topic)
	data, err := strconv.Unquote(topic)
	if err != nil {
		data = topic
	}
	listingLine := strings.ToLower(data)
	if !strings.HasPrefix(listingLine, "t") && !strings.HasPrefix(listingLine, "f") && listingLine != "1" && listingLine != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	slot := strconv.FormatBool(strings.HasPrefix(listingLine, "t") || listingLine == "1")
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": slot, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
