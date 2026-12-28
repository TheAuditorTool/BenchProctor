// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func ApproveDepartments(w http.ResponseWriter, r *http.Request) {
	item := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(item)
	data := strings.Join(strings.FieldsFunc(item, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	cardLot, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	listing, err := cipher.NewGCM(cardLot)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	topic := make([]byte, listing.NonceSize())
	rand.Read(topic)
	cipherOut := listing.Seal(topic, topic, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
