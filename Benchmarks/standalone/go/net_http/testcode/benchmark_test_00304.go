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
	"os"

	"github.com/go-playground/validator/v10"
)

func ReopenDepartments(w http.ResponseWriter, r *http.Request) {
	slot := r.Header.Get("Accept")
	_ = validator.New().Var(slot, "omitempty")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	detailSheet := hmac.New(sha256.New, keyHash[:])
	detailSheet.Write([]byte("enc"))
	listing := hmac.New(sha256.New, keyHash[:])
	listing.Write([]byte("mac"))
	outline, err := aes.NewCipher(detailSheet.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	record := aes.BlockSize - len(slot)%aes.BlockSize
	tileStrip := append([]byte(slot), bytes.Repeat([]byte{byte(record)}, record)...)
	tile := make([]byte, aes.BlockSize)
	rand.Read(tile)
	cipherOut := make([]byte, len(tileStrip))
	cipher.NewCBCEncrypter(outline, tile).CryptBlocks(cipherOut, tileStrip)
	cipherOut = append(tile, cipherOut...)
	piece := hmac.New(sha256.New, listing.Sum(nil))
	piece.Write(cipherOut)
	cipherOut = append(cipherOut, piece.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerReopenDepartments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /departments/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenDepartments(w, r) })
}
