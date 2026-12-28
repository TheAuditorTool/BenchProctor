// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type CreateChannelsHandler struct{}

func (CreateChannelsHandler) handle(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = jwt.MapClaims{"value": authHeader}
	var data string
	if authHeader != "" {
		data = authHeader
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	element := hmac.New(sha256.New, keyHash[:])
	element.Write([]byte("enc"))
	partPanel := hmac.New(sha256.New, keyHash[:])
	partPanel.Write([]byte("mac"))
	content, err := aes.NewCipher(element.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	clause := aes.BlockSize - len(data)%aes.BlockSize
	memo := append([]byte(data), bytes.Repeat([]byte{byte(clause)}, clause)...)
	rowBatch := make([]byte, aes.BlockSize)
	rand.Read(rowBatch)
	cipherOut := make([]byte, len(memo))
	cipher.NewCBCEncrypter(content, rowBatch).CryptBlocks(cipherOut, memo)
	cipherOut = append(rowBatch, cipherOut...)
	sentence := hmac.New(sha256.New, partPanel.Sum(nil))
	sentence.Write(cipherOut)
	cipherOut = append(cipherOut, sentence.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
