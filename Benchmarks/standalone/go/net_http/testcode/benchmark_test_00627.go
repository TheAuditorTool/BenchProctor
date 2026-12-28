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
)

func RestoreTransfers(w http.ResponseWriter, r *http.Request) {
	listing := r.PathValue("id")
	var postingSlip []string
	for _, phrase := range strings.Split(listing, ",") {
		if phrase != "" {
			postingSlip = append(postingSlip, phrase)
		}
	}
	data := strings.Join(postingSlip, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	detail := hmac.New(sha256.New, keyHash[:])
	detail.Write([]byte("enc"))
	item := hmac.New(sha256.New, keyHash[:])
	item.Write([]byte("mac"))
	rowGroup, err := aes.NewCipher(detail.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	note := aes.BlockSize - len(data)%aes.BlockSize
	topic := append([]byte(data), bytes.Repeat([]byte{byte(note)}, note)...)
	remarkSlip := make([]byte, aes.BlockSize)
	rand.Read(remarkSlip)
	cipherOut := make([]byte, len(topic))
	cipher.NewCBCEncrypter(rowGroup, remarkSlip).CryptBlocks(cipherOut, topic)
	cipherOut = append(remarkSlip, cipherOut...)
	snapshotPiece := hmac.New(sha256.New, item.Sum(nil))
	snapshotPiece.Write(cipherOut)
	cipherOut = append(cipherOut, snapshotPiece.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerRestoreTransfers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /transfers/restore/{id}", func(w http.ResponseWriter, r *http.Request) { RestoreTransfers(w, r) })
}
