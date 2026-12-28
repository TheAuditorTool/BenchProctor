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

func SuspendRegistrations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.Header.Values("X-Tag")
	var captionItem string
	if len(row) > 0 {
		captionItem = row[0]
	}
	_ = jwt.MapClaims{"value": captionItem}
	var data string
	switch trimmed := strings.TrimSpace(captionItem); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	notice := hmac.New(sha256.New, keyHash[:])
	notice.Write([]byte("enc"))
	heading := hmac.New(sha256.New, keyHash[:])
	heading.Write([]byte("mac"))
	outline, err := aes.NewCipher(notice.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	entryPart := aes.BlockSize - len(data)%aes.BlockSize
	textStrip := append([]byte(data), bytes.Repeat([]byte{byte(entryPart)}, entryPart)...)
	tileUnit := make([]byte, aes.BlockSize)
	rand.Read(tileUnit)
	cipherOut := make([]byte, len(textStrip))
	cipher.NewCBCEncrypter(outline, tileUnit).CryptBlocks(cipherOut, textStrip)
	cipherOut = append(tileUnit, cipherOut...)
	fieldPart := hmac.New(sha256.New, heading.Sum(nil))
	fieldPart.Write(cipherOut)
	cipherOut = append(cipherOut, fieldPart.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerSuspendRegistrations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/registrations/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendRegistrations(w, r) })
}
