// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func LockListings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(heading)
	data := strings.TrimFunc(heading, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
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
	blockLeaf := hmac.New(sha256.New, keyHash[:])
	blockLeaf.Write([]byte("enc"))
	row := hmac.New(sha256.New, keyHash[:])
	row.Write([]byte("mac"))
	strip := hmac.New(sha256.New, row.Sum(nil))
	strip.Write(sealed[:len(sealed)-sha256.Size])
	if !hmac.Equal(strip.Sum(nil), sealed[len(sealed)-sha256.Size:]) {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	notice, err := aes.NewCipher(blockLeaf.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	remarkItem := sealed[aes.BlockSize : len(sealed)-sha256.Size]
	text := make([]byte, len(remarkItem))
	cipher.NewCBCDecrypter(notice, sealed[:aes.BlockSize]).CryptBlocks(text, remarkItem)
	if int(text[len(text)-1]) == 0 || int(text[len(text)-1]) > aes.BlockSize {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	plainOut := text[:len(text)-int(text[len(text)-1])]
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}
