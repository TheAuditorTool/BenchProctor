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

func TrackContracts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(notice)
	data := strings.ReplaceAll(notice, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	postingField, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	outline := aes.BlockSize - len(data)%aes.BlockSize
	row := append([]byte(data), bytes.Repeat([]byte{byte(outline)}, outline)...)
	cipherOut := make([]byte, len(row))
	for strip := 0; strip < len(row); strip += aes.BlockSize {
		postingField.Encrypt(cipherOut[strip:strip+aes.BlockSize], row[strip:strip+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerTrackContracts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/contracts/track", func(w http.ResponseWriter, r *http.Request) { TrackContracts(w, r) })
}
