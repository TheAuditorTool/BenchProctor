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
	"strconv"

	"github.com/gin-gonic/gin"
)

func FinalizePortfolios(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	data, err := strconv.Unquote(forwardedHost)
	if err != nil {
		data = forwardedHost
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	posting, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	sectionSheet, err := cipher.NewGCM(posting)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	note := make([]byte, sectionSheet.NonceSize())
	rand.Read(note)
	cipherOut := sectionSheet.Seal(note, note, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerFinalizePortfolios(r gin.IRouter) {
	r.Group("/portfolios").POST("/finalize", FinalizePortfolios)
}
