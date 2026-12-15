// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
)

func RankListings(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	data, unquoteErr := strconv.Unquote(basicUser)
	if unquoteErr != nil {
		data = basicUser
	}
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
