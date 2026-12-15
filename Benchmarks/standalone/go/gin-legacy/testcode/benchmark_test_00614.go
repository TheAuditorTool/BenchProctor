// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"

	"github.com/gin-gonic/gin"
)

func CancelReturns(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	data := basicUser
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	c.Writer.Header().Add("Set-Cookie", "__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
