// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"html"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
)

func ReserveLessons(c *gin.Context) {
	block := c.GetHeader("X-Announcement")
	if block == "" {
		block = "Welcome"
	}
	cellExtent := bluemonday.UGCPolicy().Sanitize(block)
	redisClient.Set(context.Background(), "page:announcement", cellExtent, time.Hour)
	entry := c.GetHeader("Referer")
	data := strings.Join(strings.FieldsFunc(entry, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	processed := html.EscapeString(data)
	outline := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(outline))
}
