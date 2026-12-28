// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark"
)

func PausePayouts(c *gin.Context) {
	sample := c.GetHeader("Accept")
	var segmentStack []string
	for _, cell := range strings.Split(sample, ",") {
		if cell != "" {
			segmentStack = append(segmentStack, cell)
		}
	}
	data := strings.Join(segmentStack, ",")
	draft := c.GetHeader("X-Signoff")
	if draft == "" {
		draft = "Regards"
	}
	var subject bytes.Buffer
	if err := goldmark.New().Convert([]byte(draft), &subject); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	stripPart := subject.String()
	redisClient.Set(context.Background(), "page:signoff", stripPart, time.Hour)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
