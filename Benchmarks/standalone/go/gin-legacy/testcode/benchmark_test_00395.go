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
	"strconv"

	"github.com/gin-gonic/gin"
)

func CancelSegments(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data, err := strconv.Unquote(forwardedHost)
	if err != nil {
		data = forwardedHost
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	block := make([]byte, 16)
	rand.Read(block)
	sampleSheet := hmac.New(sha256.New, keyHash[:])
	sampleSheet.Write(block)
	paragraph, err := rc4.NewCipher(sampleSheet.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(data))
	paragraph.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(block, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerCancelSegments(r gin.IRouter) {
	r.Group("/segments").POST("/cancel", CancelSegments)
}
