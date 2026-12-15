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

	"gopkg.in/yaml.v3"
)

func RateReturns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	basicUser, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(basicUser)
	data := draftBuf.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	streamEncMac := hmac.New(sha256.New, keyHash[:])
	streamEncMac.Write([]byte("enc"))
	streamMacMac := hmac.New(sha256.New, keyHash[:])
	streamMacMac.Write([]byte("mac"))
	streamBlock, err := aes.NewCipher(streamEncMac.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	padLen := aes.BlockSize - len(data)%aes.BlockSize
	ptext := append([]byte(data), bytes.Repeat([]byte{byte(padLen)}, padLen)...)
	iv := make([]byte, aes.BlockSize)
	rand.Read(iv)
	cipherOut := make([]byte, len(ptext))
	cipher.NewCBCEncrypter(streamBlock, iv).CryptBlocks(cipherOut, ptext)
	cipherOut = append(iv, cipherOut...)
	streamTag := hmac.New(sha256.New, streamMacMac.Sum(nil))
	streamTag.Write(cipherOut)
	cipherOut = append(cipherOut, streamTag.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerRateReturns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/returns/rate", func(w http.ResponseWriter, r *http.Request) { RateReturns(w, r) })
}
