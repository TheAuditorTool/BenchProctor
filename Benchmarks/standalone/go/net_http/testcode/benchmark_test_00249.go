// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PinBadges(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	var card map[string]interface{}
	json.Unmarshal([]byte(jsonValue), &card)
	data, _ := card["value"].(string)
	contentColumn := r.URL.Query().Get("preset")
	if contentColumn == "" {
		contentColumn = "config.json"
	}
	excerpt := filepath.Join("/var/app/data", filepath.Base(contentColumn))
	if postingStack, err := os.Stat(excerpt); err == nil {
		w.Header().Set("X-Preset-Size", strconv.FormatInt(postingStack.Size(), 10))
	}
	clauseLot := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !clauseLot.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
