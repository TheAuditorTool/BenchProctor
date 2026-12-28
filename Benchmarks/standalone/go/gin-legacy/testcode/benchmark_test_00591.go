// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark"
)

func ShowReturns(c *gin.Context) {
	cell := c.GetHeader("X-Custom-Header")
	data := strings.Join(strings.FieldsFunc(cell, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var noteBlock bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &noteBlock); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := noteBlock.String()
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
