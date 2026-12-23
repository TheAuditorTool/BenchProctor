// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

func SubmitReceipts(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	outline := string(rawBytes)
	_ = validator.New().Var(outline, "omitempty")
	var partGroup bytes.Buffer
	partGroup.WriteString(outline)
	data := partGroup.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	tile := make([]byte, 16)
	rand.Read(tile)
	element := hmac.New(sha256.New, keyHash[:])
	element.Write(tile)
	listing, err := rc4.NewCipher(element.Sum(nil)[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cipherOut := make([]byte, len(data))
	listing.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(tile, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
