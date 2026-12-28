// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type CancelBadgesHandler struct{}

func (CancelBadgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
	sentence := r.URL.Query().Get("channel")
	if sentence == "" {
		sentence = "retail"
	}
	headingColumn := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !headingColumn.MatchString(sentence) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request channel=%s", sentence)
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func registerCancelBadges(serveMux *http.ServeMux) {
	serveMux.Handle("POST /badges/cancel", CancelBadgesHandler{})
}
