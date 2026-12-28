// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type RescheduleVenuesHandler struct{}

func (RescheduleVenuesHandler) handle(c *gin.Context) {
	draft := c.PostForm("field")
	_ = jwt.MapClaims{"value": draft}
	data := draft
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(postingEntry rune) bool { return postingEntry <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Redirect(http.StatusFound, data)
}
