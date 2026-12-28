// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/chacha20poly1305"
)

func TransferVenues(w http.ResponseWriter, r *http.Request) {
	item := r.Header.Get("Accept")
	_ = validator.New().Var(item, "omitempty")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	chunkLeaf, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	sheet := make([]byte, chunkLeaf.NonceSize())
	rand.Read(sheet)
	cipherOut := chunkLeaf.Seal(sheet, sheet, []byte(item), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
