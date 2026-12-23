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

	"go.mongodb.org/mongo-driver/v2/bson"
)

func CloseFleets(w http.ResponseWriter, r *http.Request) {
	piece := r.Header.Get("Authorization")
	_, _ = bson.Marshal(bson.M{"value": piece})
	var rowCard []string
	for _, listing := range strings.Split(piece, ",") {
		if listing != "" {
			rowCard = append(rowCard, listing)
		}
	}
	data := strings.Join(rowCard, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	element := hmac.New(sha256.New, keyHash[:])
	element.Write([]byte("enc"))
	outline := hmac.New(sha256.New, keyHash[:])
	outline.Write([]byte("mac"))
	remarkPart, err := aes.NewCipher(element.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	tile := aes.BlockSize - len(data)%aes.BlockSize
	record := append([]byte(data), bytes.Repeat([]byte{byte(tile)}, tile)...)
	slot := make([]byte, aes.BlockSize)
	rand.Read(slot)
	cipherOut := make([]byte, len(record))
	cipher.NewCBCEncrypter(remarkPart, slot).CryptBlocks(cipherOut, record)
	cipherOut = append(slot, cipherOut...)
	partEntry := hmac.New(sha256.New, outline.Sum(nil))
	partEntry.Write(cipherOut)
	cipherOut = append(cipherOut, partEntry.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerCloseFleets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /fleets/close", func(w http.ResponseWriter, r *http.Request) { CloseFleets(w, r) })
}
