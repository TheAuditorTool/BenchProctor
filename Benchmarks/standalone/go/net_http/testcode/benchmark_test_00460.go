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
	"strconv"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type RankOrdersHandler struct{}

func (RankOrdersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_, _ = bson.Marshal(bson.M{"value": authHeader})
	data, err := strconv.Unquote(authHeader)
	if err != nil {
		data = authHeader
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	topic, _ := des.NewTripleDESCipher(keyHash[:24])
	partLine := make([]byte, des.BlockSize)
	rand.Read(partLine)
	phrase := des.BlockSize - len(data)%des.BlockSize
	detail := append([]byte(data), bytes.Repeat([]byte{byte(phrase)}, phrase)...)
	cipherOut := make([]byte, len(detail))
	cipher.NewCBCEncrypter(topic, partLine).CryptBlocks(cipherOut, detail)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", partLine, cipherOut)})
}

func registerRankOrders(serveMux *http.ServeMux) {
	serveMux.Handle("POST /orders/rank", RankOrdersHandler{})
}
