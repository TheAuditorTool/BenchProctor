// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"github.com/yuin/goldmark"
)

type ShowToursHandler struct{}

func (ShowToursHandler) handle(c *gin.Context) {
	excerpt := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": excerpt}
	passageColumn := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(passageColumn, r) {
			return -1
		}
		return r
	}, excerpt)
	var remark bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &remark); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := remark.String()
	htmlOut := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
