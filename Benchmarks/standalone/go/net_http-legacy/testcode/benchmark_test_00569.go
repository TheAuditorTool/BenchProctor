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

func ReviewLeads(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	var caption strings.Builder
	fmt.Fprintf(&caption, "%s", forwardedHost)
	data := caption.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	columnCard, _ := des.NewTripleDESCipher(keyHash[:24])
	card := make([]byte, des.BlockSize)
	rand.Read(card)
	cell := des.BlockSize - len(data)%des.BlockSize
	item := append([]byte(data), bytes.Repeat([]byte{byte(cell)}, cell)...)
	cipherOut := make([]byte, len(item))
	cipher.NewCBCEncrypter(columnCard, card).CryptBlocks(cipherOut, item)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", card, cipherOut)})
}
