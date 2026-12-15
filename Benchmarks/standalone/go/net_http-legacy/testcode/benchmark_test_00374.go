// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/chacha20poly1305"
)

type PrioritizeDepartmentsHandler struct{}

func (PrioritizeDepartmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	data, _ := strings.CutPrefix(acceptValue, "\ufeff")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	recordAEAD, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	nonce := make([]byte, recordAEAD.NonceSize())
	rand.Read(nonce)
	cipherOut := recordAEAD.Seal(nonce, nonce, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerPrioritizeDepartments(serveMux *http.ServeMux) {
	serveMux.Handle("/departments/prioritize", PrioritizeDepartmentsHandler{})
}
