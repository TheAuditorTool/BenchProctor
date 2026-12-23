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
	"gopkg.in/yaml.v3"
)

type UpdateItinerariesHandler struct{}

func (UpdateItinerariesHandler) handle(c *gin.Context) {
	section := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(section)
	data, _ := url.QueryUnescape(section)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	slotStack, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	page, err := cipher.NewGCM(slotStack)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	row := make([]byte, page.NonceSize())
	rand.Read(row)
	cipherOut := page.Seal(row, row, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
