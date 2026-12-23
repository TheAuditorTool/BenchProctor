// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func ShowTasks(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := fmt.Sprintf("%.65536s", rawBody)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	piece, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	postingLot := aes.BlockSize - len(data)%aes.BlockSize
	element := append([]byte(data), bytes.Repeat([]byte{byte(postingLot)}, postingLot)...)
	cipherOut := make([]byte, len(element))
	for outline := 0; outline < len(element); outline += aes.BlockSize {
		piece.Encrypt(cipherOut[outline:outline+aes.BlockSize], element[outline:outline+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
