// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/chacha20poly1305"
)

func DetailDrivers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = jwt.MapClaims{"value": authHeader}
	var data string
	if len(authHeader) > 0 {
		data = authHeader
	} else {
		data = "default"
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	row, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	outlineCard := make([]byte, row.NonceSize())
	rand.Read(outlineCard)
	cipherOut := row.Seal(outlineCard, outlineCard, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
