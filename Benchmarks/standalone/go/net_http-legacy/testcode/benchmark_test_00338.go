// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
)

type TransferInstallmentsHandler struct{}

func (TransferInstallmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt := r.Host
	_ = jwt.MapClaims{"value": excerpt}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	noteColumn, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	item := aes.BlockSize - len(excerpt)%aes.BlockSize
	panel := append([]byte(excerpt), bytes.Repeat([]byte{byte(item)}, item)...)
	cipherOut := make([]byte, len(panel))
	for cell := 0; cell < len(panel); cell += aes.BlockSize {
		noteColumn.Encrypt(cipherOut[cell:cell+aes.BlockSize], panel[cell:cell+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerTransferInstallments(serveMux *http.ServeMux) {
	serveMux.Handle("/installments/transfer", TransferInstallmentsHandler{})
}
