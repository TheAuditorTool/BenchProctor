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

func BatchItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	pageRecord := row.Value
	_ = jwt.MapClaims{"value": pageRecord}
	heading := strings.Split(pageRecord, ",")
	data := strings.Join(heading, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	passage, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	notice := aes.BlockSize - len(data)%aes.BlockSize
	outlineLine := append([]byte(data), bytes.Repeat([]byte{byte(notice)}, notice)...)
	cipherOut := make([]byte, len(outlineLine))
	for strip := 0; strip < len(outlineLine); strip += aes.BlockSize {
		passage.Encrypt(cipherOut[strip:strip+aes.BlockSize], outlineLine[strip:strip+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
