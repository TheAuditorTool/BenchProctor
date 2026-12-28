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

	"go.mongodb.org/mongo-driver/v2/bson"
)

type HoldBalancesHandler struct{}

func (HoldBalancesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_, _ = bson.Marshal(bson.M{"value": authHeader})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	phrase, _ := des.NewTripleDESCipher(keyHash[:24])
	blockExtent := make([]byte, des.BlockSize)
	rand.Read(blockExtent)
	listing := des.BlockSize - len(authHeader)%des.BlockSize
	detail := append([]byte(authHeader), bytes.Repeat([]byte{byte(listing)}, listing)...)
	cipherOut := make([]byte, len(detail))
	cipher.NewCBCEncrypter(phrase, blockExtent).CryptBlocks(cipherOut, detail)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", blockExtent, cipherOut)})
}

func registerHoldBalances(serveMux *http.ServeMux) {
	serveMux.Handle("POST /balances/hold", HoldBalancesHandler{})
}
