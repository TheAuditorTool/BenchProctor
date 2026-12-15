// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RestoreVisits(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(fieldValue)
	data := draftBuf.String()
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(ch rune) bool { return ch <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	processed := data
	c.Redirect(http.StatusFound, processed)
}
