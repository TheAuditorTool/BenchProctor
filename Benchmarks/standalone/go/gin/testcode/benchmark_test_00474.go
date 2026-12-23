// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	texttemplate "text/template"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
)

func ReviewSurveys(c *gin.Context) {
	block := c.PostForm("field")
	_ = validator.New().Var(block, "omitempty")
	data := fmt.Sprintf("%.65536s", block)
	var postingUnit bytes.Buffer
	outline := []byte(data)
	if err := renderer.New().Render(&postingUnit, outline, parser.New().Parse(outline)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := postingUnit.String()
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/html", greeting.Bytes())
}
