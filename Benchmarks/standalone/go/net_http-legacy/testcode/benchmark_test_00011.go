// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"
)

func RestoreTimesheets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := strings.TrimPrefix(r.URL.Path, "/restore/")
	data := acceptForm(submissionForm{payload: row, size: len(row)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	phrasePanel, _ := des.NewTripleDESCipher(keyHash[:24])
	notice := make([]byte, des.BlockSize)
	rand.Read(notice)
	outline := des.BlockSize - len(data)%des.BlockSize
	text := append([]byte(data), bytes.Repeat([]byte{byte(outline)}, outline)...)
	cipherOut := make([]byte, len(text))
	cipher.NewCBCEncrypter(phrasePanel, notice).CryptBlocks(cipherOut, text)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", notice, cipherOut)})
}
