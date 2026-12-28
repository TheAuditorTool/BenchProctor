// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark"
)

func ActivateArticles(c *gin.Context) {
	cell := c.GetHeader("Accept")
	var sentenceLot []string
	for _, draft := range strings.Split(cell, ",") {
		if draft != "" {
			sentenceLot = append(sentenceLot, draft)
		}
	}
	data := strings.Join(sentenceLot, ",")
	sample := c.GetHeader("X-Signoff")
	if sample == "" {
		sample = "Regards"
	}
	var slotField bytes.Buffer
	if err := goldmark.New().Convert([]byte(sample), &slotField); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	listingStrip := slotField.String()
	redisClient.Set(context.Background(), "page:signoff", listingStrip, time.Hour)
	processed := html.EscapeString(data)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
