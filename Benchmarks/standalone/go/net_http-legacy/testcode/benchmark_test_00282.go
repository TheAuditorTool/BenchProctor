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
	"gopkg.in/yaml.v3"
)

func AssignDevices(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	text := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(text)
	data, _ := strings.CutPrefix(text, "\ufeff")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	pagePart, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	row := blowfish.BlockSize - len(data)%blowfish.BlockSize
	outline := append([]byte(data), bytes.Repeat([]byte{byte(row)}, row)...)
	notice := make([]byte, blowfish.BlockSize)
	rand.Read(notice)
	cipherOut := make([]byte, len(outline))
	cipher.NewCBCEncrypter(pagePart, notice).CryptBlocks(cipherOut, outline)
	cipherOut = append(notice, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
