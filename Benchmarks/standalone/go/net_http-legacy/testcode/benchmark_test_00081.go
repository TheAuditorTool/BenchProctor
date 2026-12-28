// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func ListSeasons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(heading)
	data, _ := strings.CutPrefix(heading, "\ufeff")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	subjectPart, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	passage, err := cipher.NewGCM(subjectPart)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	partLot := make([]byte, passage.NonceSize())
	rand.Read(partLot)
	cipherOut := passage.Seal(partLot, partLot, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
