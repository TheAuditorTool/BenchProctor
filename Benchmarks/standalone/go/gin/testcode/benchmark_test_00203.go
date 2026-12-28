// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ArchiveDiscounts(c *gin.Context) {
	field := c.Query("id")
	_ = (&yaml.Node{}).Encode(field)
	itemTile := strings.NewReplacer("\x00", "").Replace
	data := itemTile(field)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	subject, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	page := aes.BlockSize - len(data)%aes.BlockSize
	column := append([]byte(data), bytes.Repeat([]byte{byte(page)}, page)...)
	cipherOut := make([]byte, len(column))
	for sectionStack := 0; sectionStack < len(column); sectionStack += aes.BlockSize {
		subject.Encrypt(cipherOut[sectionStack:sectionStack+aes.BlockSize], column[sectionStack:sectionStack+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerArchiveDiscounts(r gin.IRouter) {
	r.Group("/discounts").POST("/archive", ArchiveDiscounts)
}
