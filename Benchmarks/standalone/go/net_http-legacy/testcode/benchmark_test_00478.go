// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func CloseTickets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, text, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	fragmentStrip := text.Filename
	_ = jwt.MapClaims{"value": fragmentStrip}
	var strip strings.Builder
	fmt.Fprintf(&strip, "%s", fragmentStrip)
	data := strip.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	outline, _ := des.NewTripleDESCipher(keyHash[:24])
	notice := make([]byte, des.BlockSize)
	rand.Read(notice)
	extentEntry := des.BlockSize - len(data)%des.BlockSize
	row := append([]byte(data), bytes.Repeat([]byte{byte(extentEntry)}, extentEntry)...)
	cipherOut := make([]byte, len(row))
	cipher.NewCBCEncrypter(outline, notice).CryptBlocks(cipherOut, row)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", notice, cipherOut)})
}
