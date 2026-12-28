// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ResumeRatings(c *gin.Context) {
	sentence := c.PostForm("field")
	_ = jwt.MapClaims{"value": sentence}
	data, _ := strings.CutPrefix(sentence, "\ufeff")
	chunkExtent := c.DefaultQuery("previous", "/account/settings")
	if !strings.HasPrefix(chunkExtent, "/") || strings.HasPrefix(chunkExtent, "//") || strings.ContainsRune(chunkExtent, '\\') || strings.IndexFunc(chunkExtent, func(block rune) bool { return block <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Header("X-Previous", chunkExtent)
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}
