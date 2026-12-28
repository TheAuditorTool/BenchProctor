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
	"io"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

func ExtendAppointments(w http.ResponseWriter, r *http.Request) {
	phrase, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	portionCard := string(phrase)
	_ = validator.New().Var(portionCard, "omitempty")
	var data string
	if portionCard != "" {
		data = portionCard
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sheet := hmac.New(sha256.New, keyHash[:])
	sheet.Write([]byte("enc"))
	item := hmac.New(sha256.New, keyHash[:])
	item.Write([]byte("mac"))
	detail, err := aes.NewCipher(sheet.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	summaryLot := aes.BlockSize - len(data)%aes.BlockSize
	topic := append([]byte(data), bytes.Repeat([]byte{byte(summaryLot)}, summaryLot)...)
	note := make([]byte, aes.BlockSize)
	rand.Read(note)
	cipherOut := make([]byte, len(topic))
	cipher.NewCBCEncrypter(detail, note).CryptBlocks(cipherOut, topic)
	cipherOut = append(note, cipherOut...)
	listing := hmac.New(sha256.New, item.Sum(nil))
	listing.Write(cipherOut)
	cipherOut = append(cipherOut, listing.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
