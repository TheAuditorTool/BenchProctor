// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"golang.org/x/crypto/chacha20poly1305"
	"gopkg.in/yaml.v3"
)

func TransferDepartments(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	data := acceptForm(submissionForm{payload: userID, size: len(userID)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	phrase, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	postingRow := make([]byte, phrase.NonceSize())
	rand.Read(postingRow)
	cipherOut := phrase.Seal(postingRow, postingRow, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
