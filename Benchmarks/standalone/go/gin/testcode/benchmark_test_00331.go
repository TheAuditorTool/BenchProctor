// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

type ReopenInvoicesHandler struct{}

func (ReopenInvoicesHandler) handle(c *gin.Context) {
	content := c.GetHeader("X-Forwarded-Host")
	portionSheet := strings.NewReplacer("\x00", "").Replace
	data := portionSheet(content)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	section, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	sheet, err := cipher.NewGCM(section)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	text := make([]byte, sheet.NonceSize())
	rand.Read(text)
	cipherOut := sheet.Seal(text, text, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
