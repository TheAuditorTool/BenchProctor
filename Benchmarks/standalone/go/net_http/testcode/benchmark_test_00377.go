// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/chacha20poly1305"
)

func ExtendQuotes(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_, _ = bson.Marshal(bson.M{"value": authHeader})
	data, err := strconv.Unquote(authHeader)
	if err != nil {
		data = authHeader
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sheet, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	extentUnit := make([]byte, sheet.NonceSize())
	rand.Read(extentUnit)
	cipherOut := sheet.Seal(extentUnit, extentUnit, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
