// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ShowLessons(w http.ResponseWriter, r *http.Request) {
	var excerpt struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&excerpt); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	quoteLeaf := excerpt.Payload
	_, _ = bson.Marshal(bson.M{"value": quoteLeaf})
	portion := strings.NewReplacer("\x00", "").Replace
	data := portion(quoteLeaf)
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	probe.Body.Close()
	if probe.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
