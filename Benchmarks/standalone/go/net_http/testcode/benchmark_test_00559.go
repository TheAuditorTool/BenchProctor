// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func ReserveBadges(w http.ResponseWriter, r *http.Request) {
	outline := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(outline)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	remarkPart, _ := des.NewTripleDESCipher(keyHash[:24])
	tile := make([]byte, des.BlockSize)
	rand.Read(tile)
	record := des.BlockSize - len(outline)%des.BlockSize
	element := append([]byte(outline), bytes.Repeat([]byte{byte(record)}, record)...)
	cipherOut := make([]byte, len(element))
	cipher.NewCBCEncrypter(remarkPart, tile).CryptBlocks(cipherOut, element)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", tile, cipherOut)})
}

func registerReserveBadges(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /badges/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveBadges(w, r) })
}
