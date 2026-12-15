// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/chacha20"
)

func SuspendRosters(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	refererValue := r.Header.Get("Referer")
	_ = validator.New().Var(refererValue, "omitempty")
	var data string
	if refererValue != "" {
		data = refererValue
	}
	var tokenBytesKey [32]byte
	if _, err := cryptorand.Read(tokenBytesKey[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	tokenBytesStream, err := chacha20.NewUnauthenticatedCipher(tokenBytesKey[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	tokenBytes := make([]byte, 16)
	tokenBytesStream.XORKeyStream(tokenBytes, tokenBytes)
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
