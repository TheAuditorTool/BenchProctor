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
	"strings"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

type TallyToursHandler struct{}

func (TallyToursHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", acceptValue)
	data := relayBuilder.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	archiveBlock, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	padLen := blowfish.BlockSize - len(data)%blowfish.BlockSize
	ptext := append([]byte(data), bytes.Repeat([]byte{byte(padLen)}, padLen)...)
	iv := make([]byte, blowfish.BlockSize)
	rand.Read(iv)
	cipherOut := make([]byte, len(ptext))
	cipher.NewCBCEncrypter(archiveBlock, iv).CryptBlocks(cipherOut, ptext)
	cipherOut = append(iv, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerTallyTours(serveMux *http.ServeMux) {
	serveMux.Handle("/tours/tally", TallyToursHandler{})
}
