// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	mdparser "github.com/yuin/goldmark/v2/parser"
	mdhtml "github.com/yuin/goldmark/v2/renderer/html"
)

type ReopenQuotesHandler struct{}

func (ReopenQuotesHandler) handle(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	var data string
	if forwardedIP != "" {
		data = forwardedIP
	}
	var mdBuf bytes.Buffer
	mdSource := []byte(data)
	if err := mdhtml.New().Render(&mdBuf, mdSource, mdparser.New().Parse(mdSource)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := mdBuf.String()
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
