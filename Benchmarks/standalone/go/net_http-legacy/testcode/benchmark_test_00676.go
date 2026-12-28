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

	"github.com/golang-jwt/jwt/v5"
)

func SubmitGuests(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	text := r.Header.Values("X-Tag")
	var noteColumn string
	if len(text) > 0 {
		noteColumn = text[0]
	}
	_ = jwt.MapClaims{"value": noteColumn}
	var data string
	switch trimmed := strings.TrimSpace(noteColumn); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	row, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	strip := aes.BlockSize - len(data)%aes.BlockSize
	notice := append([]byte(data), bytes.Repeat([]byte{byte(strip)}, strip)...)
	cipherOut := make([]byte, len(notice))
	for headingStrip := 0; headingStrip < len(notice); headingStrip += aes.BlockSize {
		row.Encrypt(cipherOut[headingStrip:headingStrip+aes.BlockSize], notice[headingStrip:headingStrip+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerSubmitGuests(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/guests/submit", func(w http.ResponseWriter, r *http.Request) { SubmitGuests(w, r) })
}
