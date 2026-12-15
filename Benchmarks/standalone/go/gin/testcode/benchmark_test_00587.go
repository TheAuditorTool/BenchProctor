// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

func FinalizeExpenses(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(tagHeader)
	data := draftBuf.String()
	sessionCookie, err := http.ParseSetCookie("__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		c.String(http.StatusBadRequest, "malformed session")
		return
	}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
