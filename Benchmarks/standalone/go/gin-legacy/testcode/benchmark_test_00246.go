// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html/template"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func DetailAllocations(c *gin.Context) {
	userID := c.Query("id")
	_ = jwt.MapClaims{"value": userID}
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", userID)
	data := relayBuilder.String()
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(template.HTMLEscapeString(data))
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}

func registerDetailAllocations(r gin.IRouter) {
	r.Group("/allocations").POST("/detail", DetailAllocations)
}
