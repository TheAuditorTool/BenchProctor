// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

func CreateFacilities(w http.ResponseWriter, r *http.Request) {
	listing := r.Header.Get("Accept")
	_ = validator.New().Var(listing, "omitempty")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	recordPage := make([]byte, 16)
	rand.Read(recordPage)
	slot := hmac.New(sha256.New, keyHash[:])
	slot.Write(recordPage)
	tile, err := rc4.NewCipher(slot.Sum(nil)[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cipherOut := make([]byte, len(listing))
	tile.XORKeyStream(cipherOut, []byte(listing))
	cipherOut = append(recordPage, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
