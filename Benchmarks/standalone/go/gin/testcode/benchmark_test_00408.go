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
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type SummarizePeriodsHandler struct{}

func (SummarizePeriodsHandler) handle(c *gin.Context) {
	segment, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	excerptBatch := string(segment)
	_ = validator.New().Var(excerptBatch, "omitempty")
	data := acceptForm(submissionForm{payload: excerptBatch, size: len(excerptBatch)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	field := hmac.New(sha256.New, keyHash[:])
	field.Write([]byte("enc"))
	column := hmac.New(sha256.New, keyHash[:])
	column.Write([]byte("mac"))
	page, err := aes.NewCipher(field.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	remarkBatch := aes.BlockSize - len(data)%aes.BlockSize
	subject := append([]byte(data), bytes.Repeat([]byte{byte(remarkBatch)}, remarkBatch)...)
	portion := make([]byte, aes.BlockSize)
	rand.Read(portion)
	cipherOut := make([]byte, len(subject))
	cipher.NewCBCEncrypter(page, portion).CryptBlocks(cipherOut, subject)
	cipherOut = append(portion, cipherOut...)
	postingBatch := hmac.New(sha256.New, column.Sum(nil))
	postingBatch.Write(cipherOut)
	cipherOut = append(cipherOut, postingBatch.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
