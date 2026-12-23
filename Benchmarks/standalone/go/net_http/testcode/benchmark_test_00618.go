// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"golang.org/x/crypto/blowfish"
	"gopkg.in/yaml.v3"
)

func FinalizeBids(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := fmt.Sprintf("%.65536s", rawBody)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	piece, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	rowPage := blowfish.BlockSize - len(data)%blowfish.BlockSize
	listing := append([]byte(data), bytes.Repeat([]byte{byte(rowPage)}, rowPage)...)
	tile := make([]byte, blowfish.BlockSize)
	rand.Read(tile)
	cipherOut := make([]byte, len(listing))
	cipher.NewCBCEncrypter(piece, tile).CryptBlocks(cipherOut, listing)
	cipherOut = append(tile, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerFinalizeBids(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /bids/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeBids(w, r) })
}
