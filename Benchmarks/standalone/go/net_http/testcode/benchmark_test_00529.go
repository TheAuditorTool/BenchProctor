// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/bcrypt"
)

func MergeCampaigns(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	jsonValue := reqBody.Payload
	_, _ = bson.Marshal(bson.M{"value": jsonValue})
	data := fmt.Sprintf("%.65536s", jsonValue)
	pwDigest := sha256.New()
	pwDigest.Write([]byte(data))
	hashedPw, err := bcrypt.GenerateFromPassword([]byte(base64.StdEncoding.EncodeToString(pwDigest.Sum(nil))), bcrypt.DefaultCost)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	nameBytes := make([]byte, 4)
	rand.Read(nameBytes)
	username := fmt.Sprintf("member-%x", nameBytes)
	DB.Exec("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", username, string(hashedPw))
	RespondJSON(w, http.StatusCreated, map[string]string{"username": username})
}

func registerMergeCampaigns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /campaigns/merge", func(w http.ResponseWriter, r *http.Request) { MergeCampaigns(w, r) })
}
