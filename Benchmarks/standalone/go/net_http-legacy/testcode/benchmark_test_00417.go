// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/blowfish"
)

func EstimatePurchases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	slotEntry := cell.Value
	_ = jwt.MapClaims{"value": slotEntry}
	var data string
	switch item := strings.TrimSpace(slotEntry); {
	case item == "":
		data = ""
	case len(item) > 65536:
		data = item[:65536]
	default:
		data = item
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	panel, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	summary := blowfish.BlockSize - len(data)%blowfish.BlockSize
	memoSlip := append([]byte(data), bytes.Repeat([]byte{byte(summary)}, summary)...)
	card := make([]byte, blowfish.BlockSize)
	rand.Read(card)
	cipherOut := make([]byte, len(memoSlip))
	cipher.NewCBCEncrypter(panel, card).CryptBlocks(cipherOut, memoSlip)
	cipherOut = append(card, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerEstimatePurchases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/purchases/estimate", func(w http.ResponseWriter, r *http.Request) { EstimatePurchases(w, r) })
}
