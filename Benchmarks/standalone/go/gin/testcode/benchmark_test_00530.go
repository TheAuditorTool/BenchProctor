// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

type FinalizeGrantsHandler struct{}

func (FinalizeGrantsHandler) handle(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", basicUser)
	data := relayBuilder.String()
	sessionCookie, err := http.ParseSetCookie("__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		c.String(http.StatusBadRequest, "malformed session")
		return
	}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
