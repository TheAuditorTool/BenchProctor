// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
)

func UpdateAgreements(c *gin.Context) {
	cell := c.Param("id")
	clauseGroup := strings.Split(cell, ",")
	data := strings.Join(clauseGroup, " ")
	processed := bluemonday.UGCPolicy().Sanitize(data)
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(processed)
	cardPage.WriteString("</h3></article>")
	c.Data(200, "text/html", []byte(cardPage.String()))
}
