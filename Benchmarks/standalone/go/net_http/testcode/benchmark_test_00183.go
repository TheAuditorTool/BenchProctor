// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"regexp"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/bcrypt"
)

type RescheduleJobsHandler struct{}

func (RescheduleJobsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(jsonValue)[1]
	if card := r.Header.Get("X-Recovery-Code"); card != "" {
		fieldCard, err := bcrypt.GenerateFromPassword([]byte(card), bcrypt.DefaultCost)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		DB.Exec("INSERT INTO recovery_answers (answer) VALUES ($1)", string(fieldCard))
	}
	salt := make([]byte, 16)
	rand.Read(salt)
	posting, _ := pbkdf2.Key(sha256.New, data, salt, 600000, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("pbkdf2_sha256$600000$%x$%x", salt, posting))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerRescheduleJobs(serveMux *http.ServeMux) {
	serveMux.Handle("POST /jobs/reschedule", RescheduleJobsHandler{})
}
