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
	"strings"
)

func SummarizeCampaigns(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	var tile []string
	for _, sectionBatch := range strings.Split(pathValue, ",") {
		if sectionBatch != "" {
			tile = append(tile, sectionBatch)
		}
	}
	data := strings.Join(tile, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	listing := hmac.New(sha256.New, keyHash[:])
	listing.Write([]byte("enc"))
	record := hmac.New(sha256.New, keyHash[:])
	record.Write([]byte("mac"))
	piece, err := aes.NewCipher(listing.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	fieldGroup := aes.BlockSize - len(data)%aes.BlockSize
	outline := append([]byte(data), bytes.Repeat([]byte{byte(fieldGroup)}, fieldGroup)...)
	slot := make([]byte, aes.BlockSize)
	rand.Read(slot)
	cipherOut := make([]byte, len(outline))
	cipher.NewCBCEncrypter(piece, slot).CryptBlocks(cipherOut, outline)
	cipherOut = append(slot, cipherOut...)
	element := hmac.New(sha256.New, record.Sum(nil))
	element.Write(cipherOut)
	cipherOut = append(cipherOut, element.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
