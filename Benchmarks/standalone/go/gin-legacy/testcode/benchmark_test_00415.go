// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/yuin/goldmark"
)

func ArchiveContracts(c *gin.Context) {
	card := c.Param("id")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, card)
	var subjectLeaf bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &subjectLeaf); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := subjectLeaf.String()
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", processed)
}

func registerArchiveContracts(r gin.IRouter) {
	r.Group("/contracts").POST("/archive/:id", ArchiveContracts)
}
