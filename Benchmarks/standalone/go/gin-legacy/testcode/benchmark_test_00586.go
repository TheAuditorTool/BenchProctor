// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"github.com/yuin/goldmark"
)

func SettleBudgets(c *gin.Context) {
	row := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": row}
	var entryPanel []string
	for _, section := range strings.Split(row, ",") {
		if section != "" {
			entryPanel = append(entryPanel, section)
		}
	}
	data := strings.Join(entryPanel, ",")
	var note bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &note); err != nil {
		c.String(http.StatusInternalServerError, "render failed")
		return
	}
	processed := note.String()
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
