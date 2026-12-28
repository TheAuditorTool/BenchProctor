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
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func EstimateReviews(c *gin.Context) {
	column := c.GetHeader("Authorization")
	_, _ = bson.Marshal(bson.M{"value": column})
	data, err := strconv.Unquote(column)
	if err != nil {
		data = column
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	clauseUnit, _ := aes.NewCipher(keyHash[:])
	segment, _ := cipher.NewGCM(clauseUnit)
	subject := make([]byte, segment.NonceSize())
	rand.Read(subject)
	cipherOut := segment.Seal(subject, subject, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
