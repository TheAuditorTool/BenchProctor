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

func BatchShipments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.Header.Get("X-Forwarded-Host")
	data := strings.TrimFunc(row, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	quoteEntry, _ := des.NewTripleDESCipher(keyHash[:24])
	outline := make([]byte, des.BlockSize)
	rand.Read(outline)
	notice := des.BlockSize - len(data)%des.BlockSize
	passage := append([]byte(data), bytes.Repeat([]byte{byte(notice)}, notice)...)
	cipherOut := make([]byte, len(passage))
	cipher.NewCBCEncrypter(quoteEntry, outline).CryptBlocks(cipherOut, passage)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", outline, cipherOut)})
}
