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
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RateItineraries(c *gin.Context) {
	posting, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(posting)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(posting)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	contentGroup := hmac.New(sha256.New, keyHash[:])
	contentGroup.Write([]byte("enc"))
	note := hmac.New(sha256.New, keyHash[:])
	note.Write([]byte("mac"))
	paragraph, err := aes.NewCipher(contentGroup.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	block := aes.BlockSize - len(data)%aes.BlockSize
	noticeGroup := append([]byte(data), bytes.Repeat([]byte{byte(block)}, block)...)
	subject := make([]byte, aes.BlockSize)
	rand.Read(subject)
	cipherOut := make([]byte, len(noticeGroup))
	cipher.NewCBCEncrypter(paragraph, subject).CryptBlocks(cipherOut, noticeGroup)
	cipherOut = append(subject, cipherOut...)
	chunk := hmac.New(sha256.New, note.Sum(nil))
	chunk.Write(cipherOut)
	cipherOut = append(cipherOut, chunk.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerRateItineraries(r gin.IRouter) {
	r.Group("/itineraries").POST("/rate", RateItineraries)
}
