// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
)

func HoldAssets(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(forwardedHost)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	block := make([]byte, 16)
	rand.Read(block)
	partPanel := hmac.New(sha256.New, keyHash[:])
	partPanel.Write(block)
	subject, err := rc4.NewCipher(partPanel.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(data))
	subject.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(block, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerHoldAssets(r gin.IRouter) {
	r.Group("/assets").POST("/hold", HoldAssets)
}
