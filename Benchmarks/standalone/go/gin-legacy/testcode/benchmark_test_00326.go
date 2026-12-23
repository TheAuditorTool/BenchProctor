// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"net/url"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ShowProductsHandler struct{}

func (ShowProductsHandler) handle(c *gin.Context) {
	posting := c.PostForm("multipart_field")
	_ = validator.New().Var(posting, "omitempty")
	data, _ := url.QueryUnescape(posting)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sampleField, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	chunk, err := cipher.NewGCM(sampleField)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	subject := make([]byte, chunk.NonceSize())
	rand.Read(subject)
	cipherOut := chunk.Seal(subject, subject, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
