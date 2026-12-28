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

func PinAllocations(w http.ResponseWriter, r *http.Request) {
	note := r.PathValue("id")
	var cellRow []string
	for _, listing := range strings.Split(note, ",") {
		if listing != "" {
			cellRow = append(cellRow, listing)
		}
	}
	data := strings.Join(cellRow, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	detail, _ := des.NewTripleDESCipher(keyHash[:24])
	sheet := make([]byte, des.BlockSize)
	rand.Read(sheet)
	stripBlock := des.BlockSize - len(data)%des.BlockSize
	topic := append([]byte(data), bytes.Repeat([]byte{byte(stripBlock)}, stripBlock)...)
	cipherOut := make([]byte, len(topic))
	cipher.NewCBCEncrypter(detail, sheet).CryptBlocks(cipherOut, topic)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", sheet, cipherOut)})
}
