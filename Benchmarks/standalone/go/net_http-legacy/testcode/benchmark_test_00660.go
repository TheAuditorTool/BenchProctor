// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

type RankContractsHandler struct{}

func (RankContractsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	acceptValue := r.Header.Get("Accept")
	_ = validator.New().Var(acceptValue, "omitempty")
	data := acceptValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	legacyBlock, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	iv := make([]byte, des.BlockSize)
	rand.Read(iv)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(legacyBlock, iv).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(iv, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerRankContracts(serveMux *http.ServeMux) {
	serveMux.Handle("/contracts/rank", RankContractsHandler{})
}
