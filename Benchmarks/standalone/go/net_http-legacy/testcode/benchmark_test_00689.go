// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"encoding/hex"
	"net/http"

	"github.com/go-playground/validator/v10"
	_ "golang.org/x/crypto/blake2b"
)

func DuplicatePrograms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	fingerprint := crypto.BLAKE2b_256.New()
	fingerprint.Write([]byte(originValue))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerDuplicatePrograms(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/programs/duplicate", func(w http.ResponseWriter, r *http.Request) { DuplicatePrograms(w, r) })
}
