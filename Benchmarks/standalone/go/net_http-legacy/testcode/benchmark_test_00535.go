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

func ReserveBalances(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = jwt.MapClaims{"value": cookieValue}
	data := acceptForm(submissionForm{payload: cookieValue, size: len(cookieValue)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	archiveEncMac := hmac.New(sha256.New, keyHash[:])
	archiveEncMac.Write([]byte("enc"))
	archiveMacMac := hmac.New(sha256.New, keyHash[:])
	archiveMacMac.Write([]byte("mac"))
	archiveBlock, err := aes.NewCipher(archiveEncMac.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	padLen := aes.BlockSize - len(data)%aes.BlockSize
	ptext := append([]byte(data), bytes.Repeat([]byte{byte(padLen)}, padLen)...)
	iv := make([]byte, aes.BlockSize)
	rand.Read(iv)
	cipherOut := make([]byte, len(ptext))
	cipher.NewCBCEncrypter(archiveBlock, iv).CryptBlocks(cipherOut, ptext)
	cipherOut = append(iv, cipherOut...)
	archiveTag := hmac.New(sha256.New, archiveMacMac.Sum(nil))
	archiveTag.Write(cipherOut)
	cipherOut = append(cipherOut, archiveTag.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerReserveBalances(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/balances/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveBalances(w, r) })
}
