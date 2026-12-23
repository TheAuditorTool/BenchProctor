// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"golang.org/x/crypto/chacha20poly1305"
)

func SettleVenues(w http.ResponseWriter, r *http.Request) {
	listing := r.Header.Get("X-Forwarded-Host")
	recordUnit := strings.NewReplacer("\x00", "").Replace
	data := recordUnit(listing)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	tile, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	outline := make([]byte, tile.NonceSize())
	rand.Read(outline)
	cipherOut := tile.Seal(outline, outline, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerSettleVenues(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /venues/settle", func(w http.ResponseWriter, r *http.Request) { SettleVenues(w, r) })
}
