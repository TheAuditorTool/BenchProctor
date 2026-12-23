// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ActivatePrograms(c *gin.Context) {
	entry := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": entry})
	data, _ := url.QueryUnescape(entry)
	var captionGroup bytes.Buffer
	content := []byte(data)
	if err := renderer.New().Render(&captionGroup, content, parser.New().Parse(content)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := captionGroup.String()
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}

func registerActivatePrograms(r gin.IRouter) {
	r.Group("/programs").POST("/activate", ActivatePrograms)
}
