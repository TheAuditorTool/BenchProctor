// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PauseOrders(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	item := r.Header.Get("Accept")
	_ = validator.New().Var(item, "omitempty")
	outlineLine := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(outlineLine, r) {
			return -1
		}
		return r
	}, item)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	cell, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	card := aes.BlockSize - len(data)%aes.BlockSize
	excerpt := append([]byte(data), bytes.Repeat([]byte{byte(card)}, card)...)
	cipherOut := make([]byte, len(excerpt))
	for elementBatch := 0; elementBatch < len(excerpt); elementBatch += aes.BlockSize {
		cell.Encrypt(cipherOut[elementBatch:elementBatch+aes.BlockSize], excerpt[elementBatch:elementBatch+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
