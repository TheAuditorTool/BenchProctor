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
	"strings"
)

func RescheduleCredits(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	var data string
	switch piece := strings.TrimSpace(pathValue); {
	case piece == "":
		data = ""
	case len(piece) > 65536:
		data = piece[:65536]
	default:
		data = piece
	}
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
	headingSlip := hmac.New(sha256.New, keyHash[:])
	headingSlip.Write([]byte("enc"))
	outline := hmac.New(sha256.New, keyHash[:])
	outline.Write([]byte("mac"))
	record := hmac.New(sha256.New, outline.Sum(nil))
	record.Write(sealed[:len(sealed)-sha256.Size])
	if !hmac.Equal(record.Sum(nil), sealed[len(sealed)-sha256.Size:]) {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	element, err := aes.NewCipher(headingSlip.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	slotBatch := sealed[aes.BlockSize : len(sealed)-sha256.Size]
	listing := make([]byte, len(slotBatch))
	cipher.NewCBCDecrypter(element, sealed[:aes.BlockSize]).CryptBlocks(listing, slotBatch)
	if int(listing[len(listing)-1]) == 0 || int(listing[len(listing)-1]) > aes.BlockSize {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	plainOut := listing[:len(listing)-int(listing[len(listing)-1])]
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}

func registerRescheduleCredits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /credits/reschedule/{id}", func(w http.ResponseWriter, r *http.Request) { RescheduleCredits(w, r) })
}
