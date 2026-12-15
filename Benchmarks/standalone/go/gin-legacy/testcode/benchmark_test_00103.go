// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark"
	"gopkg.in/yaml.v3"
)

func TransferSegments(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(cookieValue)
	data, _ := url.QueryUnescape(cookieValue)
	var mdBuf bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &mdBuf); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := mdBuf.String()
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
