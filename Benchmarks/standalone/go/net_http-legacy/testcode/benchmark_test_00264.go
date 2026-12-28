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

	"github.com/golang-jwt/jwt/v5"
)

func ReopenContacts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = jwt.MapClaims{"value": authHeader}
	var data string
	if authHeader != "" {
		data = authHeader
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	notice := hmac.New(sha256.New, keyHash[:])
	notice.Write([]byte("enc"))
	textRecord := hmac.New(sha256.New, keyHash[:])
	textRecord.Write([]byte("mac"))
	strip, err := aes.NewCipher(notice.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	text := aes.BlockSize - len(data)%aes.BlockSize
	passage := append([]byte(data), bytes.Repeat([]byte{byte(text)}, text)...)
	itemPiece := make([]byte, aes.BlockSize)
	rand.Read(itemPiece)
	cipherOut := make([]byte, len(passage))
	cipher.NewCBCEncrypter(strip, itemPiece).CryptBlocks(cipherOut, passage)
	cipherOut = append(itemPiece, cipherOut...)
	row := hmac.New(sha256.New, textRecord.Sum(nil))
	row.Write(cipherOut)
	cipherOut = append(cipherOut, row.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
