// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ExtendPackages(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	item := strings.Split(forwardedIP, ",")
	for i, field := range item {
		item[i] = strings.TrimSpace(field)
	}
	data := strings.Join(item, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	quotePanel, _ := des.NewTripleDESCipher(keyHash[:24])
	excerpt := make([]byte, des.BlockSize)
	rand.Read(excerpt)
	caption := des.BlockSize - len(data)%des.BlockSize
	panel := append([]byte(data), bytes.Repeat([]byte{byte(caption)}, caption)...)
	cipherOut := make([]byte, len(panel))
	cipher.NewCBCEncrypter(quotePanel, excerpt).CryptBlocks(cipherOut, panel)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", excerpt, cipherOut)})
}

func registerExtendPackages(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/packages/extend", func(w http.ResponseWriter, r *http.Request) { ExtendPackages(w, r) })
}
