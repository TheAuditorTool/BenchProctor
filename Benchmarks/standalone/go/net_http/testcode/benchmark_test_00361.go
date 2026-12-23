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
	"strings"
)

func CloseAllocations(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	var listing []string
	for _, portionEntry := range strings.Split(pathValue, ",") {
		if portionEntry != "" {
			listing = append(listing, portionEntry)
		}
	}
	data := strings.Join(listing, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	outline, _ := des.NewTripleDESCipher(keyHash[:24])
	slot := make([]byte, des.BlockSize)
	rand.Read(slot)
	record := des.BlockSize - len(data)%des.BlockSize
	chunkBatch := append([]byte(data), bytes.Repeat([]byte{byte(record)}, record)...)
	cipherOut := make([]byte, len(chunkBatch))
	cipher.NewCBCEncrypter(outline, slot).CryptBlocks(cipherOut, chunkBatch)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", slot, cipherOut)})
}
