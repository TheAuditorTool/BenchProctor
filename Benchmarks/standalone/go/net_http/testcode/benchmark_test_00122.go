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

func ConfirmVenues(w http.ResponseWriter, r *http.Request) {
	topic := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(topic)
	recastStack := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(recastStack, topic)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	fragmentPart, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	detail, err := cipher.NewGCM(fragmentPart)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	outlinePanel := make([]byte, detail.NonceSize())
	rand.Read(outlinePanel)
	cipherOut := detail.Seal(outlinePanel, outlinePanel, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
