// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ActivateContactsHandler struct{}

func (ActivateContactsHandler) handle(c *gin.Context) {
	text := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(text)
	pieceRow := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(pieceRow, r) {
			return -1
		}
		return r
	}, text)
	detail := sha256.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", detail)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
