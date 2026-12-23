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

func ShowMilestones(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt := r.Header.Get("Accept")
	_ = validator.New().Var(excerpt, "omitempty")
	captionBlock := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(captionBlock, r) {
			return -1
		}
		return r
	}, excerpt)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	item := hmac.New(sha256.New, keyHash[:])
	item.Write([]byte("enc"))
	card := hmac.New(sha256.New, keyHash[:])
	card.Write([]byte("mac"))
	panel, err := aes.NewCipher(item.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	sampleLine := aes.BlockSize - len(data)%aes.BlockSize
	summary := append([]byte(data), bytes.Repeat([]byte{byte(sampleLine)}, sampleLine)...)
	cell := make([]byte, aes.BlockSize)
	rand.Read(cell)
	cipherOut := make([]byte, len(summary))
	cipher.NewCBCEncrypter(panel, cell).CryptBlocks(cipherOut, summary)
	cipherOut = append(cell, cipherOut...)
	caption := hmac.New(sha256.New, card.Sum(nil))
	caption.Write(cipherOut)
	cipherOut = append(cipherOut, caption.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerShowMilestones(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/milestones/show", func(w http.ResponseWriter, r *http.Request) { ShowMilestones(w, r) })
}
