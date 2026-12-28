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

	"github.com/golang-jwt/jwt/v5"
)

func ActivateReviews(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = jwt.MapClaims{"value": authHeader}
	var data string
	if authHeader != "" {
		data = authHeader
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	text, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	panelSheet := make([]byte, des.BlockSize)
	rand.Read(panelSheet)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(text, panelSheet).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(panelSheet, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerActivateReviews(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/reviews/activate", func(w http.ResponseWriter, r *http.Request) { ActivateReviews(w, r) })
}
