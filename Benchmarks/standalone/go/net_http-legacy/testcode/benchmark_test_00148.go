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

func RescheduleCampaigns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(summary)
	noteColumn := strings.Split(summary, ",")
	for i, field := range noteColumn {
		noteColumn[i] = strings.TrimSpace(field)
	}
	data := strings.Join(noteColumn, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	card, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	excerpt := blowfish.BlockSize - len(data)%blowfish.BlockSize
	cell := append([]byte(data), bytes.Repeat([]byte{byte(excerpt)}, excerpt)...)
	quoteLine := make([]byte, blowfish.BlockSize)
	rand.Read(quoteLine)
	cipherOut := make([]byte, len(cell))
	cipher.NewCBCEncrypter(card, quoteLine).CryptBlocks(cipherOut, cell)
	cipherOut = append(quoteLine, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
