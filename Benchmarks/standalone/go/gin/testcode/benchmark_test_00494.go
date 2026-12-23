// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func SplitPurchases(c *gin.Context) {
	pathValue := c.Param("id")
	var data string
	if pathValue != "" {
		data = pathValue
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	remark, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	captionLine := aes.BlockSize - len(data)%aes.BlockSize
	content := append([]byte(data), bytes.Repeat([]byte{byte(captionLine)}, captionLine)...)
	cipherOut := make([]byte, len(content))
	for page := 0; page < len(content); page += aes.BlockSize {
		remark.Encrypt(cipherOut[page:page+aes.BlockSize], content[page:page+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
