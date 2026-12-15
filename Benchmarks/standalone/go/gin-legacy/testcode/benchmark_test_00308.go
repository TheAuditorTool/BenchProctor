// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

type ConfirmKitsHandler struct{}

func (ConfirmKitsHandler) handle(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	data := strings.ReplaceAll(basicUser, "\x00", "")
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
