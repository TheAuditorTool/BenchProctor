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

func FinalizeDonations(c *gin.Context) {
	row := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(row, "omitempty")
	data := acceptForm(submissionForm{payload: row, size: len(row)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	fieldBlock := hmac.New(sha256.New, keyHash[:])
	fieldBlock.Write([]byte("enc"))
	section := hmac.New(sha256.New, keyHash[:])
	section.Write([]byte("mac"))
	content, err := aes.NewCipher(fieldBlock.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	text := aes.BlockSize - len(data)%aes.BlockSize
	headingUnit := append([]byte(data), bytes.Repeat([]byte{byte(text)}, text)...)
	remark := make([]byte, aes.BlockSize)
	rand.Read(remark)
	cipherOut := make([]byte, len(headingUnit))
	cipher.NewCBCEncrypter(content, remark).CryptBlocks(cipherOut, headingUnit)
	cipherOut = append(remark, cipherOut...)
	sheet := hmac.New(sha256.New, section.Sum(nil))
	sheet.Write(cipherOut)
	cipherOut = append(cipherOut, sheet.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
