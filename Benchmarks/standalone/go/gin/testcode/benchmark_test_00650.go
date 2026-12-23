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

func DetailInvoices(c *gin.Context) {
	pathValue := c.Param("id")
	var row []string
	for _, sampleStack := range strings.Split(pathValue, ",") {
		if sampleStack != "" {
			row = append(row, sampleStack)
		}
	}
	data := strings.Join(row, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	page, _ := aes.NewCipher(keyHash[:])
	sheet, _ := cipher.NewGCM(page)
	text := make([]byte, sheet.NonceSize())
	rand.Read(text)
	cipherOut := sheet.Seal(text, text, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerDetailInvoices(r gin.IRouter) {
	r.Group("/invoices").POST("/detail/:id", DetailInvoices)
}
