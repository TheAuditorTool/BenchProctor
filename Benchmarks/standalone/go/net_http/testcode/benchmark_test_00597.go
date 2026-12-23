// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"net/url"
	"os"

	"gopkg.in/yaml.v3"
)

func CreateTenants(w http.ResponseWriter, r *http.Request) {
	element := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(element)
	data, _ := url.QueryUnescape(element)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	columnExtent := hmac.New(sha256.New, keyHash[:])
	columnExtent.Write([]byte("enc"))
	listing := hmac.New(sha256.New, keyHash[:])
	listing.Write([]byte("mac"))
	piece, err := aes.NewCipher(columnExtent.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	slot := aes.BlockSize - len(data)%aes.BlockSize
	portionPiece := append([]byte(data), bytes.Repeat([]byte{byte(slot)}, slot)...)
	tile := make([]byte, aes.BlockSize)
	rand.Read(tile)
	cipherOut := make([]byte, len(portionPiece))
	cipher.NewCBCEncrypter(piece, tile).CryptBlocks(cipherOut, portionPiece)
	cipherOut = append(tile, cipherOut...)
	record := hmac.New(sha256.New, listing.Sum(nil))
	record.Write(cipherOut)
	cipherOut = append(cipherOut, record.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
