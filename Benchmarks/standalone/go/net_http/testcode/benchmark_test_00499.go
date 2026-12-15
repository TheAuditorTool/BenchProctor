// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"encoding/json"
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/argon2"
)

func CreateCampaigns(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	data := acceptForm(submissionForm{payload: jsonValue, size: len(jsonValue)})
	salt := make([]byte, 16)
	rand.Read(salt)
	dk := argon2.IDKey([]byte(data), salt, 1, 8*1024, 1, 32)
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, fmt.Sprintf("%x:%x", salt, dk))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerCreateCampaigns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /campaigns/create", func(w http.ResponseWriter, r *http.Request) { CreateCampaigns(w, r) })
}
