// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func SuspendVenues(c *gin.Context) {
	topic, _, _ := c.Request.BasicAuth()
	outlineTile := strings.NewReplacer("\x00", "").Replace
	data := outlineTile(topic)
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSuspendVenues(r gin.IRouter) {
	r.Group("/venues").POST("/suspend", SuspendVenues)
}
