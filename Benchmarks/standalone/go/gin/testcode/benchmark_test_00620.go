// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
)

type ReviewUnitsHandler struct{}

func (ReviewUnitsHandler) handle(c *gin.Context) {
	quote, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	extentColumn := string(quote)
	data := strings.TrimFunc(extentColumn, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var remark bytes.Buffer
	fragment := []byte(data)
	if err := renderer.New().Render(&remark, fragment, parser.New().Parse(fragment)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := remark.String()
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
