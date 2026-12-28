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

func TrackPositions(w http.ResponseWriter, r *http.Request) {
	phrase, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	partRow := string(phrase)
	_ = validator.New().Var(partRow, "omitempty")
	var data string
	if partRow != "" {
		data = partRow
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	item, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	topic := blowfish.BlockSize - len(data)%blowfish.BlockSize
	sheet := append([]byte(data), bytes.Repeat([]byte{byte(topic)}, topic)...)
	headingTile := make([]byte, blowfish.BlockSize)
	rand.Read(headingTile)
	cipherOut := make([]byte, len(sheet))
	cipher.NewCBCEncrypter(item, headingTile).CryptBlocks(cipherOut, sheet)
	cipherOut = append(headingTile, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
