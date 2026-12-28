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
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ReopenMenus(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, row, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	remarkRecord := row.Filename
	_ = jwt.MapClaims{"value": remarkRecord}
	var passage strings.Builder
	fmt.Fprintf(&passage, "%s", remarkRecord)
	data := passage.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	notice := hmac.New(sha256.New, keyHash[:])
	notice.Write([]byte("enc"))
	text := hmac.New(sha256.New, keyHash[:])
	text.Write([]byte("mac"))
	elementBatch, err := aes.NewCipher(notice.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	strip := aes.BlockSize - len(data)%aes.BlockSize
	heading := append([]byte(data), bytes.Repeat([]byte{byte(strip)}, strip)...)
	subjectPart := make([]byte, aes.BlockSize)
	rand.Read(subjectPart)
	cipherOut := make([]byte, len(heading))
	cipher.NewCBCEncrypter(elementBatch, subjectPart).CryptBlocks(cipherOut, heading)
	cipherOut = append(subjectPart, cipherOut...)
	slotGroup := hmac.New(sha256.New, text.Sum(nil))
	slotGroup.Write(cipherOut)
	cipherOut = append(cipherOut, slotGroup.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerReopenMenus(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/menus/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenMenus(w, r) })
}
