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

	"github.com/go-playground/validator/v10"
)

func BatchTransfers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	panel := strings.Split(forwardedIP, ",")
	for i, field := range panel {
		panel[i] = strings.TrimSpace(field)
	}
	data := strings.Join(panel, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	textStrip, _ := aes.NewCipher(keyHash[:])
	caption, _ := cipher.NewGCM(textStrip)
	item := make([]byte, caption.NonceSize())
	rand.Read(item)
	cipherOut := caption.Seal(item, item, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
