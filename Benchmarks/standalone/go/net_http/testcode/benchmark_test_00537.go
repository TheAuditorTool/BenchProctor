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

	"gopkg.in/yaml.v3"
)

func DuplicateTransfers(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	data := acceptForm(submissionForm{payload: userID, size: len(userID)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sheet, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	quoteBatch := make([]byte, des.BlockSize)
	rand.Read(quoteBatch)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(sheet, quoteBatch).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(quoteBatch, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
