// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

func EstimateTrips(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	outline, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	entryStack := string(outline)
	_ = validator.New().Var(entryStack, "omitempty")
	data := fmt.Sprintf("%.65536s", entryStack)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	heading, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	notice := blowfish.BlockSize - len(data)%blowfish.BlockSize
	strip := append([]byte(data), bytes.Repeat([]byte{byte(notice)}, notice)...)
	portionPart := make([]byte, blowfish.BlockSize)
	rand.Read(portionPart)
	cipherOut := make([]byte, len(strip))
	cipher.NewCBCEncrypter(heading, portionPart).CryptBlocks(cipherOut, strip)
	cipherOut = append(portionPart, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
