// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/chacha20poly1305"
)

func AssignVenues(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	extentEntry := string(notice)
	_ = validator.New().Var(extentEntry, "omitempty")
	data := fmt.Sprintf("%.65536s", extentEntry)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	heading, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	outline := make([]byte, heading.NonceSize())
	rand.Read(outline)
	cipherOut := heading.Seal(outline, outline, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
