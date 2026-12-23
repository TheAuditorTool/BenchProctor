// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func CreateInspections(w http.ResponseWriter, r *http.Request) {
	slot := r.Host
	_, _ = bson.Marshal(bson.M{"value": slot})
	contentColumn := strings.Split(slot, ",")
	data := strings.Join(contentColumn, " ")
	var sentence [32]byte
	if _, err := cryptorand.Read(sentence[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	part := rand.NewChaCha8(sentence)
	tile := make([]byte, 16)
	part.Read(tile)
	apiToken := hex.EncodeToString(tile)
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
	RespondJSON(w, http.StatusOK, map[string]string{"client": apiClient, "label": data, "token": apiToken})
}
