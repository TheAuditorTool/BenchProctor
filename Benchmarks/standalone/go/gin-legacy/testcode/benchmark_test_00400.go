// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark"
	"gopkg.in/yaml.v3"
)

func ListPositions(c *gin.Context) {
	note, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(note)
	data, _ := url.QueryUnescape(note)
	var tilePiece bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &tilePiece); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := tilePiece.String()
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", processed)
}
