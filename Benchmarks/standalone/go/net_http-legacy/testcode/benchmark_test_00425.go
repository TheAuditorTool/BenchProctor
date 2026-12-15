// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/http"
	"os"
	"strings"
)

func ReviewPromotions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", originValue)
	data := relayBuilder.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	if len(sealed) < 2*aes.BlockSize+sha256.Size || (len(sealed)-sha256.Size)%aes.BlockSize != 0 {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	tokenEncMac := hmac.New(sha256.New, keyHash[:])
	tokenEncMac.Write([]byte("enc"))
	tokenMacMac := hmac.New(sha256.New, keyHash[:])
	tokenMacMac.Write([]byte("mac"))
	tokenTag := hmac.New(sha256.New, tokenMacMac.Sum(nil))
	tokenTag.Write(sealed[:len(sealed)-sha256.Size])
	if !hmac.Equal(tokenTag.Sum(nil), sealed[len(sealed)-sha256.Size:]) {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	tokenBlock, err := aes.NewCipher(tokenEncMac.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	body := sealed[aes.BlockSize : len(sealed)-sha256.Size]
	padded := make([]byte, len(body))
	cipher.NewCBCDecrypter(tokenBlock, sealed[:aes.BlockSize]).CryptBlocks(padded, body)
	if int(padded[len(padded)-1]) == 0 || int(padded[len(padded)-1]) > aes.BlockSize {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	plainOut := padded[:len(padded)-int(padded[len(padded)-1])]
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}
