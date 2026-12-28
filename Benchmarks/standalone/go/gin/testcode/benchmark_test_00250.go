// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
)

func EstimateCollections(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	quote := reqBody.Payload
	segments := strings.Split(quote, ",")
	data := strings.Join(segments, " ")
	var cardBatch bytes.Buffer
	portionStrip := []byte(data)
	if err := renderer.New().Render(&cardBatch, portionStrip, parser.New().Parse(portionStrip)); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := cardBatch.String()
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", processed)
}
