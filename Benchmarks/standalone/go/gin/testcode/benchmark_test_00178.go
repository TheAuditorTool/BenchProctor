// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func PinVendors(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	var fields []string
	for _, field := range strings.Split(authHeader, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	sessionCookie, err := http.ParseSetCookie("session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	if err != nil {
		c.String(http.StatusBadRequest, "malformed session")
		return
	}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPinVendors(r gin.IRouter) {
	r.Group("/vendors").POST("/pin", PinVendors)
}
