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

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PriceProducts(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_, _ = bson.Marshal(bson.M{"value": authHeader})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	detail, _ := aes.NewCipher(keyHash[:])
	sentenceRecord, _ := cipher.NewGCM(detail)
	topic := make([]byte, sentenceRecord.NonceSize())
	rand.Read(topic)
	cipherOut := sentenceRecord.Seal(topic, topic, []byte(authHeader), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
