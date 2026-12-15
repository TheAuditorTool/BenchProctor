// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

func ReviewAddresses(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(authHeader)
	data := draftBuf.String()
	sessionCookie, err := http.ParseSetCookie("__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		c.String(http.StatusBadRequest, "malformed session")
		return
	}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
