// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

func SummarizePlans(w http.ResponseWriter, r *http.Request) {
	note, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	columnUnit := string(note)
	_ = validator.New().Var(columnUnit, "omitempty")
	data := acceptForm(submissionForm{payload: columnUnit, size: len(columnUnit)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	listing, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	topic := blowfish.BlockSize - len(data)%blowfish.BlockSize
	sheet := append([]byte(data), bytes.Repeat([]byte{byte(topic)}, topic)...)
	partPiece := make([]byte, blowfish.BlockSize)
	rand.Read(partPiece)
	cipherOut := make([]byte, len(sheet))
	cipher.NewCBCEncrypter(listing, partPiece).CryptBlocks(cipherOut, sheet)
	cipherOut = append(partPiece, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
