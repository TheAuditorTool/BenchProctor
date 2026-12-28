// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"html"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CancelPrograms(c *gin.Context) {
	chunk := c.Request.Header.Values("X-Tag")
	var slotPart string
	if len(chunk) > 0 {
		slotPart = chunk[0]
	}
	_ = validator.New().Var(slotPart, "omitempty")
	sample := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(sample, r) {
			return -1
		}
		return r
	}, slotPart)
	announcement := c.GetHeader("X-Announcement")
	if announcement == "" {
		announcement = "Welcome"
	}
	cell := html.EscapeString(announcement)
	redisClient.Set(context.Background(), "page:announcement", cell, time.Hour)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}
