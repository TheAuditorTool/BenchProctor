// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"net/url"
	"os"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

func ConfirmRatings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.FormValue("multipart_field")
	_ = validator.New().Var(caption, "omitempty")
	data, _ := url.QueryUnescape(caption)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	clauseColumn, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	summary := blowfish.BlockSize - len(data)%blowfish.BlockSize
	excerpt := append([]byte(data), bytes.Repeat([]byte{byte(summary)}, summary)...)
	item := make([]byte, blowfish.BlockSize)
	rand.Read(item)
	cipherOut := make([]byte, len(excerpt))
	cipher.NewCBCEncrypter(clauseColumn, item).CryptBlocks(cipherOut, excerpt)
	cipherOut = append(item, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
