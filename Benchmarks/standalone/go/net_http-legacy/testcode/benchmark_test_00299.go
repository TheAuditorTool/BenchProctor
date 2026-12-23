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

	"github.com/go-playground/validator/v10"
)

func SummarizePrescriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	caption := hmac.New(sha256.New, keyHash[:])
	caption.Write([]byte("enc"))
	panelSheet := hmac.New(sha256.New, keyHash[:])
	panelSheet.Write([]byte("mac"))
	cell, err := aes.NewCipher(caption.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	card := aes.BlockSize - len(forwardedIP)%aes.BlockSize
	summary := append([]byte(forwardedIP), bytes.Repeat([]byte{byte(card)}, card)...)
	portionStack := make([]byte, aes.BlockSize)
	rand.Read(portionStack)
	cipherOut := make([]byte, len(summary))
	cipher.NewCBCEncrypter(cell, portionStack).CryptBlocks(cipherOut, summary)
	cipherOut = append(portionStack, cipherOut...)
	panel := hmac.New(sha256.New, panelSheet.Sum(nil))
	panel.Write(cipherOut)
	cipherOut = append(cipherOut, panel.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
