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
)

func ReviewVisits(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	tile := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(tile, r) {
			return -1
		}
		return r
	}, pathValue)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	outlineLeaf, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	element, err := cipher.NewGCM(outlineLeaf)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if len(sealed) < element.NonceSize() {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	plainOut, err := element.Open(nil, sealed[:element.NonceSize()], sealed[element.NonceSize():], nil)
	if err != nil {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}

func registerReviewVisits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /visits/review/{id}", func(w http.ResponseWriter, r *http.Request) { ReviewVisits(w, r) })
}
