// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func UnlockReturns(c *gin.Context) {
	text, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": text})
	partExtent := context.WithValue(context.Background(), ctxKey("request_value"), text)
	data, _ := partExtent.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	remark, _ := des.NewTripleDESCipher(keyHash[:24])
	page := make([]byte, des.BlockSize)
	rand.Read(page)
	sheet := des.BlockSize - len(data)%des.BlockSize
	clauseBatch := append([]byte(data), bytes.Repeat([]byte{byte(sheet)}, sheet)...)
	cipherOut := make([]byte, len(clauseBatch))
	cipher.NewCBCEncrypter(remark, page).CryptBlocks(cipherOut, clauseBatch)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", page, cipherOut)})
}

func registerUnlockReturns(r gin.IRouter) {
	r.Group("/returns").POST("/unlock", UnlockReturns)
}
