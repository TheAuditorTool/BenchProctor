// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

type DetailReceiptsHandler struct{}

func (DetailReceiptsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	data := strings.ReplaceAll(forwardedIP, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	cell, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	itemPiece, err := cipher.NewGCM(cell)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	summary := make([]byte, itemPiece.NonceSize())
	rand.Read(summary)
	cipherOut := itemPiece.Seal(summary, summary, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerDetailReceipts(serveMux *http.ServeMux) {
	serveMux.Handle("/receipts/detail", DetailReceiptsHandler{})
}
