// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

type DetailSubscriptionsHandler struct{}

func (DetailSubscriptionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	data := userID
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	detailItem, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	quoteLeaf, err := cipher.NewGCM(detailItem)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if len(sealed) < quoteLeaf.NonceSize() {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	plainOut, err := quoteLeaf.Open(nil, sealed[:quoteLeaf.NonceSize()], sealed[quoteLeaf.NonceSize():], nil)
	if err != nil {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}

func registerDetailSubscriptions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /subscriptions/detail", DetailSubscriptionsHandler{})
}
