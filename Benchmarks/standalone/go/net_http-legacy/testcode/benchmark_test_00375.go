// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"net/url"
	"os"

	"github.com/go-playground/validator/v10"
)

func UnlockRosters(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt := r.FormValue("multipart_field")
	_ = validator.New().Var(excerpt, "omitempty")
	data, _ := url.QueryUnescape(excerpt)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	excerptField, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cell, err := cipher.NewGCM(excerptField)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	card := make([]byte, cell.NonceSize())
	rand.Read(card)
	cipherOut := cell.Seal(card, card, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
