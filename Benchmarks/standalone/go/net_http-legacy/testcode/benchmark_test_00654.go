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

type ReserveFacilitiesHandler struct{}

func (ReserveFacilitiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = jwt.MapClaims{"value": authHeader}
	var data string
	if len(authHeader) > 0 {
		data = authHeader
	} else {
		data = "default"
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	outline, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	detailLeaf := make([]byte, des.BlockSize)
	rand.Read(detailLeaf)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(outline, detailLeaf).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(detailLeaf, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerReserveFacilities(serveMux *http.ServeMux) {
	serveMux.Handle("/facilities/reserve", ReserveFacilitiesHandler{})
}
