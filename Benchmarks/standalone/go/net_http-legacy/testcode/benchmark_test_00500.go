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

func SettleProjects(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	strip := r.Header.Get("Origin")
	columnPage := strings.Split(strip, ",")
	data := strings.Join(columnPage, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	passage := hmac.New(sha256.New, keyHash[:])
	passage.Write([]byte("enc"))
	notice := hmac.New(sha256.New, keyHash[:])
	notice.Write([]byte("mac"))
	heading, err := aes.NewCipher(passage.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	elementBatch := aes.BlockSize - len(data)%aes.BlockSize
	text := append([]byte(data), bytes.Repeat([]byte{byte(elementBatch)}, elementBatch)...)
	passagePanel := make([]byte, aes.BlockSize)
	rand.Read(passagePanel)
	cipherOut := make([]byte, len(text))
	cipher.NewCBCEncrypter(heading, passagePanel).CryptBlocks(cipherOut, text)
	cipherOut = append(passagePanel, cipherOut...)
	pieceStrip := hmac.New(sha256.New, notice.Sum(nil))
	pieceStrip.Write(cipherOut)
	cipherOut = append(cipherOut, pieceStrip.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
