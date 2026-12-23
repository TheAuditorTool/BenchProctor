// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

func SummarizeAccounts(c *gin.Context) {
	remark := c.GetHeader("X-Forwarded-Host")
	var outlineSheet bytes.Buffer
	outlineSheet.WriteString(remark)
	data := outlineSheet.String()
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
