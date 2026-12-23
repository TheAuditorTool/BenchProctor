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

func ApproveWarranties(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	remarkItem := caption.Value
	_ = jwt.MapClaims{"value": remarkItem}
	var data string
	switch card := strings.TrimSpace(remarkItem); {
	case card == "":
		data = ""
	case len(card) > 65536:
		data = card[:65536]
	default:
		data = card
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	cell := hmac.New(sha256.New, keyHash[:])
	cell.Write([]byte("enc"))
	summary := hmac.New(sha256.New, keyHash[:])
	summary.Write([]byte("mac"))
	blockPage, err := aes.NewCipher(cell.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	item := aes.BlockSize - len(data)%aes.BlockSize
	panel := append([]byte(data), bytes.Repeat([]byte{byte(item)}, item)...)
	excerpt := make([]byte, aes.BlockSize)
	rand.Read(excerpt)
	cipherOut := make([]byte, len(panel))
	cipher.NewCBCEncrypter(blockPage, excerpt).CryptBlocks(cipherOut, panel)
	cipherOut = append(excerpt, cipherOut...)
	rowPiece := hmac.New(sha256.New, summary.Sum(nil))
	rowPiece.Write(cipherOut)
	cipherOut = append(cipherOut, rowPiece.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
