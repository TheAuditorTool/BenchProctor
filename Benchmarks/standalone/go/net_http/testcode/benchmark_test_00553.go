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

func CloseFulfillments(w http.ResponseWriter, r *http.Request) {
	listing := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(listing, "omitempty")
	data := acceptForm(submissionForm{payload: listing, size: len(listing)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	postingPiece, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	outline := make([]byte, postingPiece.NonceSize())
	rand.Read(outline)
	cipherOut := postingPiece.Seal(outline, outline, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
