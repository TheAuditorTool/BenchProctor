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
)

func ShowAgreements(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	var data string
	switch slot := strings.TrimSpace(pathValue); {
	case slot == "":
		data = ""
	case len(slot) > 65536:
		data = slot[:65536]
	default:
		data = slot
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	draftStrip, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if len(sealed) < 2*des.BlockSize || len(sealed)%des.BlockSize != 0 {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	plainOut := make([]byte, len(sealed)-des.BlockSize)
	cipher.NewCBCDecrypter(draftStrip, sealed[:des.BlockSize]).CryptBlocks(plainOut, sealed[des.BlockSize:])
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}
