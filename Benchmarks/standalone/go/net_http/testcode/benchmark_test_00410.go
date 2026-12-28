// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/chacha20poly1305"
)

func SummarizeCarts(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_, _ = bson.Marshal(bson.M{"value": authHeader})
	var item []string
	for _, topicPanel := range strings.Split(authHeader, ",") {
		if topicPanel != "" {
			item = append(item, topicPanel)
		}
	}
	data := strings.Join(item, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	sheet, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if len(sealed) < sheet.NonceSize() {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	plainOut, err := sheet.Open(nil, sealed[:sheet.NonceSize()], sealed[sheet.NonceSize():], nil)
	if err != nil {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}
