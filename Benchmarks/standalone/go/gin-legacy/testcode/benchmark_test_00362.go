// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ExtendWishlists(c *gin.Context) {
	remark := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(remark)
	chunk := strings.Split(remark, ",")
	data := strings.Join(chunk, " ")
	processed := html.EscapeString(data)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}

func registerExtendWishlists(r gin.IRouter) {
	r.Group("/wishlists").POST("/extend", ExtendWishlists)
}
