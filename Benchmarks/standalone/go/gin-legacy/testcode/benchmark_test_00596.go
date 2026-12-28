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
	"strings"

	"github.com/gin-gonic/gin"
)

func TransferVendors(c *gin.Context) {
	content := c.GetHeader("Origin")
	cardPage := strings.Split(content, ",")
	data := strings.Join(cardPage, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	element := hmac.New(sha256.New, keyHash[:])
	element.Write([]byte("enc"))
	memo := hmac.New(sha256.New, keyHash[:])
	memo.Write([]byte("mac"))
	clause, err := aes.NewCipher(element.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	sentencePiece := aes.BlockSize - len(data)%aes.BlockSize
	part := append([]byte(data), bytes.Repeat([]byte{byte(sentencePiece)}, sentencePiece)...)
	sentenceLot := make([]byte, aes.BlockSize)
	rand.Read(sentenceLot)
	cipherOut := make([]byte, len(part))
	cipher.NewCBCEncrypter(clause, sentenceLot).CryptBlocks(cipherOut, part)
	cipherOut = append(sentenceLot, cipherOut...)
	topicExtent := hmac.New(sha256.New, memo.Sum(nil))
	topicExtent.Write(cipherOut)
	cipherOut = append(cipherOut, topicExtent.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
