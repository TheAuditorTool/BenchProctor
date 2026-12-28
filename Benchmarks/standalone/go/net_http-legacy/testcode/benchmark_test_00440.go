// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
)

func RatePickups(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.Host
	_ = jwt.MapClaims{"value": row}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	subjectStack := make([]byte, 16)
	rand.Read(subjectStack)
	heading := hmac.New(sha256.New, keyHash[:])
	heading.Write(subjectStack)
	text, err := rc4.NewCipher(heading.Sum(nil)[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cipherOut := make([]byte, len(row))
	text.XORKeyStream(cipherOut, []byte(row))
	cipherOut = append(subjectStack, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
