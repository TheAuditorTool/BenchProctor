// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SubmitPositions(c *gin.Context) {
	remark := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(remark)
	subjectPanel := strings.Split(remark, ",")
	data := strings.Join(subjectPanel, " ")
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}

func registerSubmitPositions(r gin.IRouter) {
	r.Group("/positions").POST("/submit", SubmitPositions)
}
