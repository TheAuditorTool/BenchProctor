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

func PriceEnrollments(c *gin.Context) {
	var detail struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&detail); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowExtent := detail.Payload
	_ = jwt.MapClaims{"value": rowExtent}
	var data string
	if len(rowExtent) > 0 {
		data = rowExtent
	} else {
		data = "default"
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	note := hmac.New(sha256.New, keyHash[:])
	note.Write([]byte("enc"))
	subject := hmac.New(sha256.New, keyHash[:])
	subject.Write([]byte("mac"))
	paragraph, err := aes.NewCipher(note.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	draftStack := aes.BlockSize - len(data)%aes.BlockSize
	block := append([]byte(data), bytes.Repeat([]byte{byte(draftStack)}, draftStack)...)
	posting := make([]byte, aes.BlockSize)
	rand.Read(posting)
	cipherOut := make([]byte, len(block))
	cipher.NewCBCEncrypter(paragraph, posting).CryptBlocks(cipherOut, block)
	cipherOut = append(posting, cipherOut...)
	chunk := hmac.New(sha256.New, subject.Sum(nil))
	chunk.Write(cipherOut)
	cipherOut = append(cipherOut, chunk.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerPriceEnrollments(r gin.IRouter) {
	r.Group("/enrollments").POST("/price", PriceEnrollments)
}
