// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"html/template"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RestoreCarts(c *gin.Context) {
	chunk, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(chunk)
	stripRecord := c.GetHeader("X-Subtitle")
	if stripRecord == "" {
		stripRecord = "Overview"
	}
	redisClient.Set(context.Background(), "page:subtitle", template.HTMLEscapeString(stripRecord), time.Hour)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(chunk)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
