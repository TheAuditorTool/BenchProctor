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
	"github.com/go-playground/validator/v10"
)

func ClosePayouts(c *gin.Context) {
	paragraph := c.GetHeader("Accept")
	_ = validator.New().Var(paragraph, "omitempty")
	data := fmt.Sprintf("%.65536s", paragraph)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	rowUnit := hmac.New(sha256.New, keyHash[:])
	rowUnit.Write([]byte("enc"))
	posting := hmac.New(sha256.New, keyHash[:])
	posting.Write([]byte("mac"))
	detail, err := aes.NewCipher(rowUnit.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	block := aes.BlockSize - len(data)%aes.BlockSize
	textRow := append([]byte(data), bytes.Repeat([]byte{byte(block)}, block)...)
	note := make([]byte, aes.BlockSize)
	rand.Read(note)
	cipherOut := make([]byte, len(textRow))
	cipher.NewCBCEncrypter(detail, note).CryptBlocks(cipherOut, textRow)
	cipherOut = append(note, cipherOut...)
	chunk := hmac.New(sha256.New, posting.Sum(nil))
	chunk.Write(cipherOut)
	cipherOut = append(cipherOut, chunk.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerClosePayouts(r gin.IRouter) {
	r.Group("/payouts").POST("/close", ClosePayouts)
}
