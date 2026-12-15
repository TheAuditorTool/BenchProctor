// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func RestoreSegments(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	data, _ := url.QueryUnescape(refererValue)
	processed := html.EscapeString(data)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
