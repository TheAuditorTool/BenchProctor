// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"

	"github.com/gin-gonic/gin"
	mdparser "github.com/yuin/goldmark/v2/parser"
	mdhtml "github.com/yuin/goldmark/v2/renderer/html"
)

func BenchmarkTest00054(c *gin.Context) {
	userID := c.Query("id")
	var data string
	if userID != "" {
		data = userID
	}
	var mdBuf bytes.Buffer
	mdSource := []byte(data)
	_ = mdhtml.New().Render(&mdBuf, mdSource, mdparser.New().Parse(mdSource))
	processed := mdBuf.String()
	htmlOut := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
