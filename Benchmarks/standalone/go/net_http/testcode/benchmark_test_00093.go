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

func AssignAddresses(w http.ResponseWriter, r *http.Request) {
	element := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(element, "omitempty")
	data := acceptForm(submissionForm{payload: element, size: len(element)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	textSlip, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	piece := blowfish.BlockSize - len(data)%blowfish.BlockSize
	outline := append([]byte(data), bytes.Repeat([]byte{byte(piece)}, piece)...)
	tile := make([]byte, blowfish.BlockSize)
	rand.Read(tile)
	cipherOut := make([]byte, len(outline))
	cipher.NewCBCEncrypter(textSlip, tile).CryptBlocks(cipherOut, outline)
	cipherOut = append(tile, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
