// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/gin-gonic/gin"
	mdparser "github.com/yuin/goldmark/v2/parser"
	mdhtml "github.com/yuin/goldmark/v2/renderer/html"
	"gopkg.in/yaml.v3"
)

type MergeTripsHandler struct{}

func (MergeTripsHandler) handle(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	var data string
	if len(authHeader) > 0 {
		data = authHeader
	} else {
		data = "default"
	}
	var mdBuf bytes.Buffer
	mdSource := []byte(data)
	if err := mdhtml.New().Render(&mdBuf, mdSource, mdparser.New().Parse(mdSource)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := mdBuf.String()
	htmlOut := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
