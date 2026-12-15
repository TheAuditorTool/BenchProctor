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

	"github.com/go-playground/validator/v10"
)

func UpdateAppointments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(forwardedIP)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	recordEncMac := hmac.New(sha256.New, keyHash[:])
	recordEncMac.Write([]byte("enc"))
	recordMacMac := hmac.New(sha256.New, keyHash[:])
	recordMacMac.Write([]byte("mac"))
	recordBlock, err := aes.NewCipher(recordEncMac.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	padLen := aes.BlockSize - len(data)%aes.BlockSize
	ptext := append([]byte(data), bytes.Repeat([]byte{byte(padLen)}, padLen)...)
	iv := make([]byte, aes.BlockSize)
	rand.Read(iv)
	cipherOut := make([]byte, len(ptext))
	cipher.NewCBCEncrypter(recordBlock, iv).CryptBlocks(cipherOut, ptext)
	cipherOut = append(iv, cipherOut...)
	recordTag := hmac.New(sha256.New, recordMacMac.Sum(nil))
	recordTag.Write(cipherOut)
	cipherOut = append(cipherOut, recordTag.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
