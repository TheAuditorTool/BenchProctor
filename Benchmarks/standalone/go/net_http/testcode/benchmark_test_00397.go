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

func ReassignDispatches(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	detail := strings.NewReplacer("\x00", "").Replace
	data := detail(userID)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	segmentExtent, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	item := aes.BlockSize - len(data)%aes.BlockSize
	topic := append([]byte(data), bytes.Repeat([]byte{byte(item)}, item)...)
	cipherOut := make([]byte, len(topic))
	for sheet := 0; sheet < len(topic); sheet += aes.BlockSize {
		segmentExtent.Encrypt(cipherOut[sheet:sheet+aes.BlockSize], topic[sheet:sheet+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
