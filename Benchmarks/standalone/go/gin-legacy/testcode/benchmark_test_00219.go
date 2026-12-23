// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20poly1305"
	"gopkg.in/yaml.v3"
)

func EstimatePrices(c *gin.Context) {
	posting := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(posting)
	textRow := strings.Split(posting, ",")
	for i, field := range textRow {
		textRow[i] = strings.TrimSpace(field)
	}
	data := strings.Join(textRow, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	chunk, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	paragraph := make([]byte, chunk.NonceSize())
	rand.Read(paragraph)
	cipherOut := chunk.Seal(paragraph, paragraph, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerEstimatePrices(r gin.IRouter) {
	r.Group("/prices").POST("/estimate", EstimatePrices)
}
