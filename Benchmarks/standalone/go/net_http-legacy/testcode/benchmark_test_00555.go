// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"golang.org/x/crypto/chacha20poly1305"
	"gopkg.in/yaml.v3"
)

func ReviewPickups(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	text, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(text)
	remarkStrip := context.WithValue(context.Background(), ctxKey("request_value"), text)
	data, _ := remarkStrip.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	heading, err := chacha20poly1305.NewX(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cellLot := make([]byte, heading.NonceSize())
	rand.Read(cellLot)
	cipherOut := heading.Seal(cellLot, cellLot, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "xchacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
