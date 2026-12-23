// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ArchiveWishlists(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var captionPage struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&captionPage); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	summary := captionPage.Item.Value
	_ = jwt.MapClaims{"value": summary}
	caption := strings.Split(summary, ",")
	data := strings.Join(caption, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	excerpt, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	subjectSlip := aes.BlockSize - len(data)%aes.BlockSize
	card := append([]byte(data), bytes.Repeat([]byte{byte(subjectSlip)}, subjectSlip)...)
	cipherOut := make([]byte, len(card))
	for cell := 0; cell < len(card); cell += aes.BlockSize {
		excerpt.Encrypt(cipherOut[cell:cell+aes.BlockSize], card[cell:cell+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
