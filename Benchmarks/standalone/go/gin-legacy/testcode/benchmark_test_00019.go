// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20poly1305"
)

func RestoreWarranties(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(forwardedHost)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	paragraph, err := chacha20poly1305.NewX(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	outlineExtent := make([]byte, paragraph.NonceSize())
	rand.Read(outlineExtent)
	cipherOut := paragraph.Seal(outlineExtent, outlineExtent, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "xchacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
