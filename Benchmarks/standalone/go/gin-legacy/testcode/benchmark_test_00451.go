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

type ResumeJobsHandler struct{}

func (ResumeJobsHandler) handle(c *gin.Context) {
	part := c.Request.Host
	_ = jwt.MapClaims{"value": part}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	entryBatch := hmac.New(sha256.New, keyHash[:])
	entryBatch.Write([]byte("enc"))
	content := hmac.New(sha256.New, keyHash[:])
	content.Write([]byte("mac"))
	element, err := aes.NewCipher(entryBatch.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	extent := aes.BlockSize - len(part)%aes.BlockSize
	excerptGroup := append([]byte(part), bytes.Repeat([]byte{byte(extent)}, extent)...)
	titlePart := make([]byte, aes.BlockSize)
	rand.Read(titlePart)
	cipherOut := make([]byte, len(excerptGroup))
	cipher.NewCBCEncrypter(element, titlePart).CryptBlocks(cipherOut, excerptGroup)
	cipherOut = append(titlePart, cipherOut...)
	sampleField := hmac.New(sha256.New, content.Sum(nil))
	sampleField.Write(cipherOut)
	cipherOut = append(cipherOut, sampleField.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
