// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
)

func PinProjects(c *gin.Context) {
	outline := c.GetHeader("X-Announcement")
	if outline == "" {
		outline = "Welcome"
	}
	postingStrip := bluemonday.UGCPolicy().Sanitize(outline)
	redisClient.Set(context.Background(), "page:announcement", postingStrip, time.Hour)
	entry := c.GetHeader("Referer")
	data := strings.Join(strings.FieldsFunc(entry, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	subject := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(subject))
}

func registerPinProjects(r gin.IRouter) {
	r.Group("/projects").POST("/pin", PinProjects)
}
