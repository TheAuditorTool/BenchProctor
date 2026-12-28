// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ArchiveAppointments(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_, _ = bson.Marshal(bson.M{"value": authHeader})
	var phrase []string
	for _, draftSheet := range strings.Split(authHeader, ",") {
		if draftSheet != "" {
			phrase = append(phrase, draftSheet)
		}
	}
	data := strings.Join(phrase, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	listing, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if len(sealed) < 2*des.BlockSize || len(sealed)%des.BlockSize != 0 {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	plainOut := make([]byte, len(sealed)-des.BlockSize)
	cipher.NewCBCDecrypter(listing, sealed[:des.BlockSize]).CryptBlocks(plainOut, sealed[des.BlockSize:])
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}
