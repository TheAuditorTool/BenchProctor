// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/chacha20poly1305"
)

func PinPackages(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	_ = jwt.MapClaims{"value": hostValue}
	data := strings.TrimFunc(hostValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	archiveAEAD, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	nonce := make([]byte, archiveAEAD.NonceSize())
	rand.Read(nonce)
	cipherOut := archiveAEAD.Seal(nonce, nonce, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
