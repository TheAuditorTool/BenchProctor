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
)

type EstimateCategoriesHandler struct{}

func (EstimateCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	outline := r.Header.Get("X-Forwarded-Host")
	data := strings.TrimFunc(outline, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	chunkPiece, _ := aes.NewCipher(keyHash[:])
	entrySlip, _ := cipher.NewGCM(chunkPiece)
	passageLeaf := make([]byte, entrySlip.NonceSize())
	rand.Read(passageLeaf)
	cipherOut := entrySlip.Seal(passageLeaf, passageLeaf, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerEstimateCategories(serveMux *http.ServeMux) {
	serveMux.Handle("/categories/estimate", EstimateCategoriesHandler{})
}
