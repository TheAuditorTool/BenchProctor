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
)

type ArchiveLoansHandler struct{}

func (ArchiveLoansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	passage := strings.TrimPrefix(r.URL.Path, "/loans/archive/")
	data := strings.ReplaceAll(passage, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	excerptItem, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	heading, err := cipher.NewGCM(excerptItem)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	row := make([]byte, heading.NonceSize())
	rand.Read(row)
	cipherOut := heading.Seal(row, row, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerArchiveLoans(serveMux *http.ServeMux) {
	serveMux.Handle("/loans/archive/", ArchiveLoansHandler{})
}
