// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func CreateLocations(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	var data string
	switch caption := strings.TrimSpace(headerValue); {
	case caption == "":
		data = ""
	case len(caption) > 65536:
		data = caption[:65536]
	default:
		data = caption
	}
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
