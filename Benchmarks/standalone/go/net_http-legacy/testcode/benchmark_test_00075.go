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

	"golang.org/x/crypto/blowfish"
)

func CreateEnrollments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	outline := r.Header.Get("Origin")
	piecePart := strings.Split(outline, ",")
	data := strings.Join(piecePart, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	text, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	strip := blowfish.BlockSize - len(data)%blowfish.BlockSize
	heading := append([]byte(data), bytes.Repeat([]byte{byte(strip)}, strip)...)
	segmentUnit := make([]byte, blowfish.BlockSize)
	rand.Read(segmentUnit)
	cipherOut := make([]byte, len(heading))
	cipher.NewCBCEncrypter(text, segmentUnit).CryptBlocks(cipherOut, heading)
	cipherOut = append(segmentUnit, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
