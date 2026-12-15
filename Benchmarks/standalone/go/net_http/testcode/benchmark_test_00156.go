// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReassignInstallments(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	data := acceptForm(submissionForm{payload: originValue, size: len(originValue)})
	var tokenBytesSeed [32]byte
	if _, err := cryptorand.Read(tokenBytesSeed[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	tokenBytesGen := rand.NewChaCha8(tokenBytesSeed)
	tokenBytes := make([]byte, 16)
	tokenBytesGen.Read(tokenBytes)
	apiToken := hex.EncodeToString(tokenBytes)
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
