// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

func FinalizePrescriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(panel, "omitempty")
	data := acceptForm(submissionForm{payload: panel, size: len(panel)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	if len(sealed) < 2*aes.BlockSize+sha256.Size || (len(sealed)-sha256.Size)%aes.BlockSize != 0 {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	captionBatch := hmac.New(sha256.New, keyHash[:])
	captionBatch.Write([]byte("enc"))
	excerpt := hmac.New(sha256.New, keyHash[:])
	excerpt.Write([]byte("mac"))
	card := hmac.New(sha256.New, excerpt.Sum(nil))
	card.Write(sealed[:len(sealed)-sha256.Size])
	if !hmac.Equal(card.Sum(nil), sealed[len(sealed)-sha256.Size:]) {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	caption, err := aes.NewCipher(captionBatch.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	listingLot := sealed[aes.BlockSize : len(sealed)-sha256.Size]
	cell := make([]byte, len(listingLot))
	cipher.NewCBCDecrypter(caption, sealed[:aes.BlockSize]).CryptBlocks(cell, listingLot)
	if int(cell[len(cell)-1]) == 0 || int(cell[len(cell)-1]) > aes.BlockSize {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	plainOut := cell[:len(cell)-int(cell[len(cell)-1])]
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}
