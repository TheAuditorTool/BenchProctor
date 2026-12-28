// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PauseVehicles(c *gin.Context) {
	text := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": text}
	data := strings.TrimFunc(text, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(tileCard rune) bool { return tileCard <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
