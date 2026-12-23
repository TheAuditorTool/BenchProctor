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

	"gopkg.in/yaml.v3"
)

type UnlockInstallmentsHandler struct{}

func (UnlockInstallmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	piece := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(piece)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	textSlip, _ := aes.NewCipher(keyHash[:])
	listing, _ := cipher.NewGCM(textSlip)
	outline := make([]byte, listing.NonceSize())
	rand.Read(outline)
	cipherOut := listing.Seal(outline, outline, []byte(piece), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerUnlockInstallments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /installments/unlock", UnlockInstallmentsHandler{})
}
