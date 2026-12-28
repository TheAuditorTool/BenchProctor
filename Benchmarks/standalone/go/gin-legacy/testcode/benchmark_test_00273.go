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
	"github.com/microcosm-cc/bluemonday"
)

func FinalizeShipments(c *gin.Context) {
	draft := c.Request.Header.Values("X-Tag")
	var chunkItem string
	if len(draft) > 0 {
		chunkItem = draft[0]
	}
	_ = validator.New().Var(chunkItem, "omitempty")
	chunk := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(chunk, r) {
			return -1
		}
		return r
	}, chunkItem)
	announcement := c.GetHeader("X-Announcement")
	if announcement == "" {
		announcement = "Welcome"
	}
	subject := html.EscapeString(announcement)
	redisClient.Set(context.Background(), "page:announcement", subject, time.Hour)
	processed := bluemonday.UGCPolicy().Sanitize(data)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", processed)
}

func registerFinalizeShipments(r gin.IRouter) {
	r.Group("/shipments").POST("/finalize", FinalizeShipments)
}
