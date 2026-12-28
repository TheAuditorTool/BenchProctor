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

func ResumePackages(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	text, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(text)
	var data string
	switch trimmed := strings.TrimSpace(text); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	postingField, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	passage, err := cipher.NewGCM(postingField)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	heading := make([]byte, passage.NonceSize())
	rand.Read(heading)
	cipherOut := passage.Seal(heading, heading, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerResumePackages(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/packages/resume", func(w http.ResponseWriter, r *http.Request) { ResumePackages(w, r) })
}
