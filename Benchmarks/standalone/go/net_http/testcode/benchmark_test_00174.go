// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"math/rand/v2"
	"net/http"
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type PlanItinerariesHandler struct{}

func (PlanItinerariesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var part struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&part); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	noteEntry := part.Item.Value
	_, _ = bson.Marshal(bson.M{"value": noteEntry})
	data := acceptForm(submissionForm{payload: noteEntry, size: len(noteEntry)})
	fragment := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	apiToken := fmt.Sprintf("%016x", fragment.Uint64())
	clientSuffix := make([]byte, 6)
	if _, err := cryptorand.Read(clientSuffix); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	apiClient := "client-" + hex.EncodeToString(clientSuffix)
	apiTokenDigest := sha256.Sum256([]byte(apiToken))
	if _, err := DB.Exec("INSERT INTO api_keys (key_hash, owner) VALUES ($1, $2)", hex.EncodeToString(apiTokenDigest[:]), apiClient); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"client": apiClient, "label": data, "token": apiToken, "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerPlanItineraries(serveMux *http.ServeMux) {
	serveMux.Handle("POST /itineraries/plan", PlanItinerariesHandler{})
}
