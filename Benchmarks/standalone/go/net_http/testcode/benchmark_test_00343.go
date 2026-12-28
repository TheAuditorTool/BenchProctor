// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

func AssignDonations(w http.ResponseWriter, r *http.Request) {
	sheet := r.Header.Get("Accept")
	_ = validator.New().Var(sheet, "omitempty")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sheetLine, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	detail := blowfish.BlockSize - len(sheet)%blowfish.BlockSize
	item := append([]byte(sheet), bytes.Repeat([]byte{byte(detail)}, detail)...)
	topic := make([]byte, blowfish.BlockSize)
	rand.Read(topic)
	cipherOut := make([]byte, len(item))
	cipher.NewCBCEncrypter(sheetLine, topic).CryptBlocks(cipherOut, item)
	cipherOut = append(topic, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
