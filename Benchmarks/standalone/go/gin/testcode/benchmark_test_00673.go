// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"net/http"
	"net/url"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ConfirmBids(c *gin.Context) {
	row := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(row)
	data, _ := url.QueryUnescape(row)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	captionCard, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	section := aes.BlockSize - len(data)%aes.BlockSize
	page := append([]byte(data), bytes.Repeat([]byte{byte(section)}, section)...)
	cipherOut := make([]byte, len(page))
	for content := 0; content < len(page); content += aes.BlockSize {
		captionCard.Encrypt(cipherOut[content:content+aes.BlockSize], page[content:content+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
