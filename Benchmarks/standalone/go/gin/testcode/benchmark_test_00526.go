// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func ListBenefits(c *gin.Context) {
	passage, _, _ := c.Request.BasicAuth()
	summaryBatch := strings.NewReplacer("\x00", "").Replace
	data := summaryBatch(passage)
	c.Writer.Header().Add("Set-Cookie", "__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
