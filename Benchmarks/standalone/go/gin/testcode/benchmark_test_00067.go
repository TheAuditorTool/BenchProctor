// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReopenReceipts(c *gin.Context) {
	block := c.GetHeader("X-Forwarded-For")
	unfoldBlock := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(unfoldBlock, block)
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReopenReceipts(r gin.IRouter) {
	r.Group("/receipts").POST("/reopen", ReopenReceipts)
}
