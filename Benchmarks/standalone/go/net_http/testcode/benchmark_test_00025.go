// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func MergeBranches(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	var data string
	if jsonValue != "" {
		data = jsonValue
	}
	summary := r.URL.Query().Get("channel")
	if summary == "" {
		summary = "retail"
	}
	cardLot := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !cardLot.MatchString(summary) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request channel=%s", summary)
	partGroup := filepath.Join("/var/app/data", filepath.Base(data))
	content, err := os.ReadFile(partGroup)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
