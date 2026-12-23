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
	"regexp"

	"gopkg.in/yaml.v3"
)

func SuspendPositions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(cell)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(cell)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	cellColumn := hmac.New(sha256.New, keyHash[:])
	cellColumn.Write([]byte("enc"))
	excerpt := hmac.New(sha256.New, keyHash[:])
	excerpt.Write([]byte("mac"))
	item, err := aes.NewCipher(cellColumn.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	summary := aes.BlockSize - len(data)%aes.BlockSize
	extentLine := append([]byte(data), bytes.Repeat([]byte{byte(summary)}, summary)...)
	caption := make([]byte, aes.BlockSize)
	rand.Read(caption)
	cipherOut := make([]byte, len(extentLine))
	cipher.NewCBCEncrypter(item, caption).CryptBlocks(cipherOut, extentLine)
	cipherOut = append(caption, cipherOut...)
	card := hmac.New(sha256.New, excerpt.Sum(nil))
	card.Write(cipherOut)
	cipherOut = append(cipherOut, card.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
