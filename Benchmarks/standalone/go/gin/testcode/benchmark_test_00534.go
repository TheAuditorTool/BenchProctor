// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PublishProjectsHandler struct{}

func (PublishProjectsHandler) handle(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	var fields []string
	for _, field := range strings.Split(multipartValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	legacyBlock, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	iv := make([]byte, des.BlockSize)
	rand.Read(iv)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(legacyBlock, iv).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(iv, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
