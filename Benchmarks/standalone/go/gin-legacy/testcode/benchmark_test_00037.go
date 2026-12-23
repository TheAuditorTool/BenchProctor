// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SplitUnits(c *gin.Context) {
	section := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": section}
	var sectionField []string
	for _, note := range strings.Split(section, ",") {
		if note != "" {
			sectionField = append(sectionField, note)
		}
	}
	data := strings.Join(sectionField, ",")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
