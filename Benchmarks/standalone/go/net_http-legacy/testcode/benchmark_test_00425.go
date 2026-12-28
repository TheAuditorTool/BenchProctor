// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
)

func BatchShifts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := r.Host
	_ = jwt.MapClaims{"value": notice}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	pieceSheet := hmac.New(sha256.New, keyHash[:])
	pieceSheet.Write([]byte("enc"))
	row := hmac.New(sha256.New, keyHash[:])
	row.Write([]byte("mac"))
	strip, err := aes.NewCipher(pieceSheet.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	text := aes.BlockSize - len(notice)%aes.BlockSize
	portionTile := append([]byte(notice), bytes.Repeat([]byte{byte(text)}, text)...)
	outline := make([]byte, aes.BlockSize)
	rand.Read(outline)
	cipherOut := make([]byte, len(portionTile))
	cipher.NewCBCEncrypter(strip, outline).CryptBlocks(cipherOut, portionTile)
	cipherOut = append(outline, cipherOut...)
	rowLot := hmac.New(sha256.New, row.Sum(nil))
	rowLot.Write(cipherOut)
	cipherOut = append(cipherOut, rowLot.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
