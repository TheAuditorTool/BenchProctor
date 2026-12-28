// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func SubmitDeliveries(w http.ResponseWriter, r *http.Request) {
	item := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(item)
	layRow := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(layRow, item)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	tileStrip, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	sheet := aes.BlockSize - len(data)%aes.BlockSize
	topic := append([]byte(data), bytes.Repeat([]byte{byte(sheet)}, sheet)...)
	cipherOut := make([]byte, len(topic))
	for listing := 0; listing < len(topic); listing += aes.BlockSize {
		tileStrip.Encrypt(cipherOut[listing:listing+aes.BlockSize], topic[listing:listing+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
