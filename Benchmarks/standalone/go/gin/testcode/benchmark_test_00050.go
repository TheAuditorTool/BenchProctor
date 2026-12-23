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

func EstimateAgreements(c *gin.Context) {
	text := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(text)
	data := strings.TrimFunc(text, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	pageUnit, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	row := make([]byte, pageUnit.NonceSize())
	rand.Read(row)
	cipherOut := pageUnit.Seal(row, row, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
