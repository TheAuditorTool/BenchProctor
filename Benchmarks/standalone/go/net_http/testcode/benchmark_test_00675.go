// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"
)

func RankTimesheets(w http.ResponseWriter, r *http.Request) {
	piece := r.Header.Get("X-Forwarded-Host")
	detailStrip := strings.NewReplacer("\x00", "").Replace
	data := detailStrip(piece)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	slot, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	record := make([]byte, des.BlockSize)
	rand.Read(record)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(slot, record).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(record, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
